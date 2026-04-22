function JSclock() {
  const times = new Date();
  const hours = times.getHours();
  const minutes = times.getMinutes();
  const seconds = times.getSeconds();
  let temp = String(hours % 12);
  if(temp === "0"){
    temp = "12";
  }
  temp += (minutes < 10 ? ":0" : ":");
  temp += (seconds < 10 ? ":0" : ":");
  temp += hours >= 12 ? " P.M " : " A.M "
  return temp;
}

JSclock()
