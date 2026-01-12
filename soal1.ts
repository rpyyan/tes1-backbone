function totalJamKerja(str: string): number{
    let result=0
    let jamMasuk=Number(str.split(" ")[0])
    let jamPulang=Number(str.split(" ")[1])
    console.log(jamMasuk,jamPulang)
    for(let i=jamMasuk; i<jamPulang; i++){
        if(result<9){
            result++
        }else if(result===9){
            result+=2
        }else{
            result+=3
        }
        console.log(result)
    }
    return result
}
