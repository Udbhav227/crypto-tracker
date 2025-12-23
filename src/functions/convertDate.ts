export const convertDate = (number: number): string => {
  var myDate = new Date(number);
  return myDate.getDate() + "/" + (myDate.getMonth() + 1);
};
