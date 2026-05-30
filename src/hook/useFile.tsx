import { Directory, File, Paths } from "expo-file-system";
import { useEffect } from "react";

export function useLocalFileSystem() {
  // Create a reference to the directory
  const myDir = new Directory(Paths.document, "code-snippet");
  //   console.log("all directory");
  //   console.log(myDir);
  // {"exists": true, "size": 0, "uri": "file:///data/user/0/host.exp.exponent/files/code-snippet/"}

  // Use .list() to get contents
  const files = myDir.list();
  console.log(files);

  const addFile = (fileName: string, content: string) => {
    const file = new File(myDir, fileName);
    file: file.create();
    file.write(content);
  };

  const handleUpdateFile = (uri: string, content: string) => {
    const file = new File(uri);
    file.write(content);
    console.log("file content is update");
  };
  const handleDeleteFile = (uri: string) => {
    const file = new File(uri);
    file.delete();
    console.log("file deleted successfully");
  };

  const handleRetrievesText = (uri: string) => {
    const file = new File(uri);
    const content = file.textSync();
    const fileInfo = file.info({ md5: true });
    console.log("get the file information");
    console.log(fileInfo);

    return { content, fileInfo };
  };

  useEffect(() => {
    if (!myDir.exists) {
      myDir.create();
    }
  }, []);

  return {
    files,
    addFile,
    handleUpdateFile,
    handleDeleteFile,
    handleRetrievesText,
  };
}
