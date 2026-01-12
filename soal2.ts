function tinggiMaksmumMenara(str: string): number{
   let result=0 
   let ukuranKotak=str.split(" ")
   for(let i=0; i<ukuranKotak.length; i++){
       let panjangDanLebar=ukuranKotak[i].split("x") 
       result+=Math.max(Number(panjangDanLebar[0]),Number(panjangDanLebar[1]))
   }
   return result 
}