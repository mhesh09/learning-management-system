interface UserInfo{
  full_name?:string,
  user_type?:string,
  email?:string,
  phone?:string,
  address?:string,
  image?:string,
  institution_name?:string,
  institution_logo?:string,
  institution_location?:string,
  institution_primary_phone?:string,
  institution_secondary_phone?:string,
}


interface QuickStatSubject{
  id?:number,
  title?:string,
  image?:string,
  progress?:number
}

interface QuickStat{
 overall_progress?:number,
 subjects?:QuickStatSubject[],
 universal_len?:number,
}