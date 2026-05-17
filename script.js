let expenses = [];
let IncomeArr = [];
let totalEx = 0;
let totalIn = 0;
let totalAll = 0;

function createExpenseItem(expense){
    //------------ส่วนของ List รายการที่จะแสดง----------//
    //สร้าง elemetใหม่ ชื่อ <li> แล้วเอาเก็บใส่ตัวแปร li
    const li = document.createElement("li");

    //update ui
    li.textContent = "[" + expense.category + "]" + expense.name + " - " + expense.amount;

    //เปลี่ยนสีตามประเภทอาหาร
    if(expense.category === "อาหาร"){
        li.classList.add("blue");
    }
    else if(expense.category === "ค่าเดินทาง"){
        li.classList.add("pink");
    }
    else if(expense.category === "ที่อยู่อาศัย"){
        li.classList.add("violet");
    }



    li.dataset.amount = expense.amount;
    
    //-------------เมื่อคลิกที่ li ฟังชั่นนีจะทำงาน--------------------
    // li.onclick = function(){

    //     //ดึงค่าจากจุดที่คลิก
    //     const value = Number(li.dataset.amount);

    //     //ลบค่าออก total
    //     total -= value;

    //     //หา element ที่มี id = total เอามาเก็บในตัวแปร
    //     const totalElement = document.getElementById("total");

    //     //เช็คเงื่อนไขการแสดง
    //     if(total === 0){
    //         totalElement.textContent = "ยังไม่มีรายจ่าย";
    //     }else{
    //         totalElement.textContent = "รายจ่ายรวม " + total ;
    //     }

    //     //การเปลี่ยนสี
    //     totalElement.classList.remove("green","orange","red");

    //     //เงื่อนไขการเปลี่ยนสี
    //     if(total < 500){
    //         totalElement.classList.add("green");
    //     }
    //     else if(total < 1000){
    //         totalElement.classList.add("orange");  
    //     }
    //     else{
    //         totalElement.classList.add("red");  
    //     }

    //     //ลบ li (ข้อความนั้นๆออกจากจอ)
    //     li.remove();
    // } 


    //-----------ปุ่ม Delete รายจ่าย---------------//
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ"

    deleteBtn.onclick = function(){
        const value = Number(li.dataset.amount);

        totalEx -= value;

        localStorage.setItem("totalExpense",totalEx);

        const totalExElement = document.getElementById("totalExpense");

        if(totalEx === 0){
            totalExElement.textContent = "ยังไม่มีรายจ่าย";
        }else{
            totalExElement.textContent = "รายจ่ายรวม " + totalEx;
        }
    

        totalExElement.classList.remove("green","orange","red");
        if(totalEx < 500){
            totalExElement.classList.add("green");
        }
        else if(totalEx < 1000){
            totalExElement.classList.add("orange");
        }
        else{
            totalExElement.classList.add("red");
        }

        expenses = expenses.filter(function(item){

            return !(
                item.name === expense.name &&
                item.amount === expense.amount &&
                item.category === expense.category
            );

        });
            
        localStorage.setItem("expenses",JSON.stringify(expenses));
           

        updateWallet();
        li.remove();
    }
 
    li.appendChild(deleteBtn);

    //หา element ที่มี id = list แล้ว append li ขึ้นไปแสดง
    document.getElementById("listExpense").appendChild(li);

}

function createIncomeItem(InCome){
    //------------ส่วนของ List รายการที่จะแสดง----------//
    //สร้าง elemetใหม่ ชื่อ <li> แล้วเอาเก็บใส่ตัวแปร li
    const li = document.createElement("li");

    //update ui
    li.textContent = "[" + InCome.categoryIncome + "]" + InCome.name + " - " + InCome.amount;

    //เปลี่ยนสีตามประเภทอาหาร
    if(InCome.categoryIncome === "ผู้ปกครอง"){
        li.classList.add("blue");
    }
    else if(InCome.categoryIncome === "ค่าเดินทาง"){
        li.classList.add("pink");
    }



    li.dataset.amount = InCome.amount;
    
    //-------------เมื่อคลิกที่ li ฟังชั่นนีจะทำงาน--------------------
    // li.onclick = function(){

    //     //ดึงค่าจากจุดที่คลิก
    //     const value = Number(li.dataset.amount);

    //     //ลบค่าออก total
    //     total -= value;

    //     //หา element ที่มี id = total เอามาเก็บในตัวแปร
    //     const totalElement = document.getElementById("total");

    //     //เช็คเงื่อนไขการแสดง
    //     if(total === 0){
    //         totalElement.textContent = "ยังไม่มีรายจ่าย";
    //     }else{
    //         totalElement.textContent = "รายจ่ายรวม " + total ;
    //     }

    //     //การเปลี่ยนสี
    //     totalElement.classList.remove("green","orange","red");

    //     //เงื่อนไขการเปลี่ยนสี
    //     if(total < 500){
    //         totalElement.classList.add("green");
    //     }
    //     else if(total < 1000){
    //         totalElement.classList.add("orange");  
    //     }
    //     else{
    //         totalElement.classList.add("red");  
    //     }

    //     //ลบ li (ข้อความนั้นๆออกจากจอ)
    //     li.remove();
    // } 


    //-----------ปุ่ม Delete รายจ่าย---------------//
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ"

    deleteBtn.onclick = function(){
        const value = Number(li.dataset.amount);

        totalIn -= value;

        localStorage.setItem("totalIncome",totalIn);

        const totalInElement = document.getElementById("totalIncome");

        if(totalIn === 0){
            totalInElement.textContent = "ยังไม่มีรายรับ";
        }else{
            totalInElement.textContent = "รายรับรวม" + totalIn;
        }
    

        totalInElement.classList.remove("green","orange","red");
        if(totalIn < 500){
            totalInElement.classList.add("green");
        }
        else if(totalEx < 1000){
            totalInElement.classList.add("orange");
        }
        else{
            totalInElement.classList.add("red");
        }

        IncomeArr = IncomeArr.filter(function(item){

            return !(
                item.name === InCome.name &&
                item.amount === InCome.amount &&
                item.categoryIncome === InCome.categoryIncome
            );

        });
            
        localStorage.setItem("IncomeArr",JSON.stringify(IncomeArr));
           

        updateWallet();
        li.remove();
    }
 
    li.appendChild(deleteBtn);

    //หา element ที่มี id = list แล้ว append li ขึ้นไปแสดง
    document.getElementById("listIncome").appendChild(li);

}

function addExpense() { //ทำงานเมื่อกดเพิ่มค่าใช้จ่าย
    
    //เอาค่าที่ user พิมพ์ในกล่อง name มาเก็บไว้
    const name = document.getElementById("name").value;
    //เอาค่าที่ user พิมพ์ในกล่อง amount มาเก็บไว้
    const amount = document.getElementById("amount").value;

    const category = document.getElementById("category").value;

    //เงื่อนไขกรณีกรอกข้อมูลไม่ครบ (ช่องว่าง)
    if(name === "" || amount === "" || category === "เลือกประเภทค่าใช้จ่าย"){
        alert("กรอกข้อมูลให้ครบถ้วน");
        return;
    }

    //แปลงค่า amount ที่รับมาจากเดิมเป็น string เปลี่ยนเป็น Int
    const amountValue = Number(amount);

    //กรณีกรอกค่าใช้จ่าย < 0 จะหยุดทำงาน แล้วขึ้น alert
    if(amountValue < 0){
        alert("กรอกราคารายจ่ายผิด");
        return;
    }

    const expense = {
        name: name,
        amount:  amountValue,
        category:  category
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",JSON.stringify(expenses)
    );


    // +ค่าใช้จ่ายรวม 
    totalEx += amountValue;

    localStorage.setItem("totalExpense", totalEx);

    //หา element ที่ id = total มาเก็บไว้ในตัวแปร
    const totalExElement = document.getElementById("totalExpense");

    //update Ui
    totalExElement.textContent = "รายจ่ายรวม: " + totalEx;

    //สำหรับเปลีั่ยนสี
    totalExElement.classList.remove("green", "orange", "red");

    
    //เงื่อนไขการเปลี่ยนสี
    if(totalEx<500){
        totalExElement.classList.add("green");
    }
    else if(totalEx<1000){
        totalExElement.classList.add("orange");
    }
    else{
        totalExElement.classList.add("red");     
    }


    createExpenseItem(expense);


    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    updateWallet();
}

function addIncome(){
    const name = document.getElementById("name").value;

    const amount = document.getElementById("amount").value;

    const categoryIncome = document.getElementById("category-Income").value;

    if(name === "" || amount === "" || categoryIncome === "เลือกประเภทรายรับ"){
        alert("กรอกข้อมูลให้ครบถ้วน");
        return;
    }

    const amountValue = Number(amount);

     if(amountValue < 0){
        alert("กรอกราคารายจ่ายผิด");
        return;
    }

    const InCome = {
        name: name,
        amount: amountValue,
        categoryIncome: categoryIncome
    };

    IncomeArr.push(InCome);

    localStorage.setItem(
        "IncomeArr",JSON.stringify(IncomeArr)
    );

    totalIn += amountValue;

    localStorage.setItem("totalIncome", totalIn);


    const totalInElement = document.getElementById("totalIncome");

    totalInElement.textContent = "รายรับรวม: " + totalIn;

    totalInElement.classList.remove("green", "orange", "red");

    if(totalIn<500){
        totalInElement.classList.add("red");
    }
    else if(totalIn<1000){
        totalInElement.classList.add("orange");
    }
    else{
        totalInElement.classList.add("green");     
    }
   
    createIncomeItem(InCome);


    updateWallet();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";    
    document.getElementById("category-Income").value = "เลือกประเภทรายรับ"
}


function updateWallet(){

    const totalAllElement = document.getElementById("totalWallet");

    totalAll = totalIn-totalEx;
    localStorage.setItem("totalAllset", totalAll);

    totalAllElement.textContent = "หักลบค่าใช้จจ่าย = " + totalAll;
}

const savedExpense = localStorage.getItem("totalExpense");
if(savedExpense !== null){
    totalEx = Number(savedExpense);
    document.getElementById("totalExpense").textContent = "รายจ่ายรวม " + totalEx;
}

const savedIncome = localStorage.getItem("totalIncome");
if(savedIncome !== null){
    totalIn = Number(savedIncome);
    document.getElementById("totalIncome").textContent = "รายรับ " + totalIn;
}

const savedTotalAll = localStorage.getItem("totalAllset");
if(savedTotalAll !== null){
    totalAll = Number(savedTotalAll);
    document.getElementById("totalWallet").textContent = "หักลบค่าใช้จจ่าย = " + totalAll;
}

function resetData(){
    totalEx = 0;
    totalIn = 0;
    totalAll = 0;

    expenses = [];
    IncomeArr = [];
    localStorage.removeItem("totalExpense");
    document.getElementById("totalExpense").textContent = "ยังไม่มีรายจ่าย";

    localStorage.removeItem("totalIncome");
    document.getElementById("totalIncome").textContent = "ยังไม่มีรายรับ";

    localStorage.removeItem("totalAllset")
    document.getElementById("totalWallet").textContent = "หักลบค่าใช้จ่าย = 0";

    localStorage.removeItem("expenses");
    localStorage.removeItem("IncomeArr");

    document.getElementById("listIncome").innerHTML = "";
    document.getElementById("listExpense").innerHTML = "";
}

const saveExpenses = localStorage.getItem("expenses");
if(saveExpenses !== null){

    expenses = JSON.parse(saveExpenses);

    console.log(expenses);

    expenses.forEach(function(expense){

        createExpenseItem(expense);
    });
}

const saveIncome = localStorage.getItem("IncomeArr");
if(saveIncome !== null){

    IncomeArr = JSON.parse(saveIncome);

    console.log(IncomeArr);

    IncomeArr.forEach(function(InCome){

        createIncomeItem(InCome);
    });
    

}

