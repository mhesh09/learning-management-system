export const makeDateReadable = (date?: string) => {
  let formattedDate = new Date().toDateString();
  if (date) formattedDate = new Date(date).toDateString();
  return formattedDate;
};


export const getInitialsNameForAvatar = (name?: string | null) => {
  if (!name) return "";
  const parts = name.split(" ");
  // Takes the first letter of the first and second words
  return parts.length >= 2 
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() 
    : parts[0][0].toUpperCase();
};

export const frontendStripHtmlTags = (text?: string | null) => {
  if (text){
    return text.replace(/<[^>]*>/g, "").trim();
  }
  return "";
}