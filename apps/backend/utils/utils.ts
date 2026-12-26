import {
  S3Client,
  ListObjectsV2Command,
  CopyObjectCommand,
} from "@aws-sdk/client-s3";

const s3 = new S3Client({region: "ap-southeast-2"});

export const copyS3Object = async (bucket: string, framework: string, projectCodeName: string, userCodeName: string) => {
    if (!bucket || !framework || !projectCodeName || !userCodeName){
        console.log("Ghanta kuch nhi mila", {bucket, framework, projectCodeName, userCodeName});
        return null;
    };
    const sourceFolder = `starter-templates/${framework}/`;
    const destinationFolder = `projects/${userCodeName}/${projectCodeName}/`;
    const listCommand = new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: sourceFolder,
    });
    const listResult = await s3.send(listCommand);

    if (!listResult.Contents || listResult.Contents.length === 0) {
        console.log("No starter files found for:", sourceFolder);
        return null;
    };

    for (const file of listResult.Contents){
        if(!file.Key || file.Key === sourceFolder) continue;

        const newKey = file.Key?.replace(sourceFolder, destinationFolder);

        const copyCommand = new CopyObjectCommand({
            Bucket: bucket,
            CopySource: encodeURI(`${bucket}/${file.Key}`),
            Key: newKey,
        });

        await s3.send(copyCommand);
    }

    return `${bucket}/${destinationFolder}`;
}

const downloadS3FilesContainer = async () => {
    
};