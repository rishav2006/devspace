import { docker } from "../lib/docker";

export const createAndStartContainer = async (
  projectCodeName: string,
  image: string,
  hostPath: string,
  containerPort: string,
) => {
  const portKey = `${containerPort}/tcp`;
  const container = await docker.createContainer({
    name: `devspace-${projectCodeName}`,
    Image: image,
    ExposedPorts: {
      [portKey]: {},
    },
    HostConfig: {
      Binds: [`${hostPath}:/app`],
      PortBindings: {
        [portKey]: [{ HostPort: "0" }],
      },
    },
  });
  await container.start();
  // return container.id;

  const info = await container.inspect();
  const hostPort = await info.NetworkSettings.Ports[`${containerPort}/tcp`]?.[0]?.HostPort;
  return {
    ContainerID : container.id,
    hostPort,
    previewURL: `localhost:${hostPort}`
  };
};

export const stopAndRemoveContainer = async (projectCodeName: string) => {
  const container = await docker.getContainer(`devspace-${projectCodeName}`);
  await container.stop();
  await container.remove();
};

export const execCommand = async (projectCodeName: string, cmd: string[]) => {
  const container = docker.getContainer(`devspace-${projectCodeName}`);
  const exec = await container.exec({
    Cmd: cmd,
    WorkingDir: "/app",
    AttachStdout: true,
    AttachStderr: true,
  });
  const stream = await exec.start({});
  return stream;
};

export const startDevServer = async (containerId: string, port: string) => {
  const container = await docker.getContainer(containerId);
  const exec = await container.exec({
    Cmd: ["npm", "run", "dev", "--", "-H", "0.0.0.0", "-p", port],
    WorkingDir: '/app',
    AttachStdout: false,
    AttachStderr: false,
  });

  await exec.start({Detach: true});
}