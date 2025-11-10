function planSelection()
{
    var c = document.getElementsByName("subs");
    var ls1 = document.getElementById("l1");
    var ls2 = document.getElementById("l2");
    var ls3 = document.getElementById("l3");
    var rs1 = document.getElementById("r1");
    var right = document.getElementById("right");
    var right1 = document.getElementById("right1");
    if(c[0].checked == true)
    {
        ls1.innerText = "YES";
        ls2.innerText = "Courtesy:police computer wing";
        ls3.innerText = "Your Passport verification is completed.Contact your passport Office";
    }
    if(c[1].checked == true)
    {
        ls1.innerText = "NO";
        ls2.innerText = "Courtesy:police computer wing";
        ls3.innerText = "Your Passport verification is NOT! completed. Please Contact your passport Office";

    }
    else
    {
        right.style.display = "block";
        right1.style.display = "none";
    }
}