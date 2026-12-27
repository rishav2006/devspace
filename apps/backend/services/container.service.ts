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
        [portKey]: [{ HostPort: containerPort }],
      },
    },
  });
  await container.start();
  return container.id;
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
