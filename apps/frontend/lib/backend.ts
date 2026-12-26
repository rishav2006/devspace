"use server"
import { prisma } from "./auth";

export const prismaProjectCreation = async (data: {
  projectCodeName: string;
  name: string;
  description: string;
  path: string;
  techStack: string;
  admin: string;
  packageManager: string;
}) => {
    const newProject = await prisma.project.create({
        data: data,
    });
    return newProject;
};

export const checkProjectName = async (codeName: string) => {
    const check = await prisma.project.findFirst({
        where: {projectCodeName: codeName}
    });
    return check !== null;
}

export const countProjects = async () => {
    const count = await prisma.project.count();
    return count;
}
