import { docker } from "../lib/docker";

export const createAndStartContainer = async (
  projectId: string,
  image: string,
  hostPath: string,
  containerPort: string,
) => {
  const portKey = `${containerPort}/tcp`;
  const container = await docker.createContainer({
    name: `devspace-${projectId}`,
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

export const stopAndRemoveContainer = async (projectId: string) => {
  const container = await docker.getContainer(`devspace-${projectId}`);
  await container.stop();
  await container.remove();
};

export const execCommand = async (projectId: string, cmd: string[]) => {
  const container = docker.getContainer(`devspace-${projectId}`);
  const exec = await container.exec({
    Cmd: cmd,
    WorkingDir: "/app",
    AttachStdout: true,
    AttachStderr: true,
  });
  const stream = await exec.start({});
  return stream;
};
