export default{
    addSuffixToFileName,
    getSafeFileName,
    getFileNameAndExtension
}

// adds suffix to file name
// filename.ext -> filenamexxx.ext
function addSuffixToFileName(fileName, suffix){

  // get file parts
  var fileParts = getFileNameAndExtension(fileName);

  return (fileParts.name+suffix+fileParts.ext);
}

function getSafeFileName(fileName){

    // new file name
    var newFileName;
  
    // get file name parts
    var fileNameParts = getFileNameAndExtension(fileName);
  
    // fix the name part
    newFileName = 
      // fix the file name
      fileNameParts.name.replace(/[^a-z0-9-]/gi, '-')
  
      // keep extension
      + '.' + fileNameParts.ext;
  
    return newFileName
}

function getFileNameAndExtension(fileName){

    var fileExtension;
  
    // get the parts of file name seprated by dot
    var fileParts = fileName.split('.');
  
    // file name without extension
    // this to be returned if extension
    // not found
    var fileNameWithNoExtension = {
      name: fileName,
      ext:''
    }
  
    
    if ( fileParts.length === 1){
  
      // file name without extension
      return fileNameWithNoExtension
    }
  
    // file with extension
  
    // get file extension
    fileExtension = fileParts[ fileParts.length - 1];
  
    // remove extension from file parts
    fileParts.splice( fileParts.length -1, 1);
  
    return{
      name: fileParts.join('.'), //since we used '.' to split in parts
      ext: fileExtension
    }
  
}