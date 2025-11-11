/**
 * frontend/src/utilities/msToHMS.js
 */



export const msToHMS = ms => {
      ms = Math.round(ms)
  let SS = Math.floor(ms / 1000)
  let MM = Math.floor(SS / 60)
  let HH = Math.floor(MM / 60)

  MM %= 60
  SS %= 60
  ms %= 1000 

  if (HH < 10) { HH = "0"+HH }
  if (MM < 10) { MM = "0"+MM }
  if (SS < 10) { SS = "0"+SS }
  if (!ms < 10) { 
    ms = "000"
  } else 
  if (ms < 10) { 
    ms = "00"+ms
  } else if (ms < 100) {
    ms = "0"
  }

  return `${HH}:${MM}:${SS},${ms}`
}


const REGEX = /(?<HH>\d+):(?<MM>\d+):(?<SS>\d+),(?<ms>\d+)/
export const hmsToMs = (string) => {
  const match = REGEX.exec(string)
  if (!match) {
    return `${string} is not in HH:MM:SS,ddd format`
  }
  
  let HH, MM, SS, ms, a
  
  ([ , HH, MM, SS, ms ] = match);
  ([ HH, MM, SS, ms ] = [ HH, MM, SS, ms ].map( string => (
    Number(string)
  )));

  return (HH * 3600000) +(MM * 60000) + (SS * 1000) + ms
}