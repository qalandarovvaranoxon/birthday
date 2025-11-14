function getMonth(){
    let monthDay = Number(document.getElementById("month").value);
    let monthName;
    switch(monthDay){
        case 1 :
            monthName = "Yanvar";
            break;
        case 2 :
            monthName = "Fevral";
            break;
        case 3 :
            monthName = "Mart";
            break;
        case 4 :
            monthName = "Aprel";
            break;
        case 5 :
            monthName = "May";
            break;
        case 6 :
            monthName = "Iyun";
            break;
        case 7 :
            monthName= "Iyul";
            break;
        case 8 :
            monthName = "Avgust";
            break;
        case 9 :
            monthName = "Sentabr";
            break;
        case 10 :
            monthName = "Oktabr";
            break;
        case 11:
            monthName = "Noyabr";
            break;
        case 12:
            monthName = "Dekabr"
            break;
        default:
            monthName = "Noto'g'ri oy";
        }
        if((day == 30||day == 30)&&(monthName == "Fevral")){
            document.getElementById("message").innerHTML =`Bunday son mavjud emas`;
        }else{
            document.getElementById("message").innerHTML = `Siz ${day}-${monthName} ${year}-yilda tug'ilgan`;
        }
    }
