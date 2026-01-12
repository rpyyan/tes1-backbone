function pemasanganPanelKayu(str: string): number{
    let result=0
    let luasPanelKayuAwal=luasPanelKayu(str.split(" ")[0])
    let totalLuasDinding=luasDinding(str.split(" ")[1])
    let totalLuasPanelKayu=0
    console.log("dinding :",totalLuasDinding)
    while(totalLuasPanelKayu<totalLuasDinding){
        totalLuasPanelKayu+=luasPanelKayuAwal
        result++
    }
    console.log("kayu: ",totalLuasPanelKayu)
    return result
}
function luasPanelKayu(str: string):number{
    let panjangDanLebarKayu=str.split("x")
    let result=Number(panjangDanLebarKayu[0])*Number(panjangDanLebarKayu[1])
    return result
}
function luasDinding(str: string):number{
    let panjangDanLebarDinding=str.split("x")
    let result=Number(panjangDanLebarDinding[0])*Number(panjangDanLebarDinding[1])
    return result
}
/*
karena code ini bertujuan menghitung total panel UTUH yang diperlukan maka,

untuk luas dinding 120x140 dengan 1 ukuran panel utuh=40x40, 
total panel UTUH yang harus disediakan adalah 11 dengan sisa 1/2 dari ukuran 1 panel utuh

untuk luas dinding 100x120 dengan 1 ukuran panel utuh=50x50,
total panel UTUH yang harus disediakan adalah 5 dengan sisa 1/5 dari ukuran 1 panel utuh
*/
