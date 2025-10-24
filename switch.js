// Coffee size Priving
// Uer Input Size of Cfofeevfr
// Accept Prompt
const prompt = require('prompt-sync')();
// Prompt 1
    console.log("Question 1 - Coffee Size Pricing")
    let coffeeSize = prompt("What is the Coffee Size?: ");
        let price; 
    switch(coffeeSize)
    {
        case "Small": 
        case "small":
            price = 2.50;
            break;

        case "Medium":
        case "medium":
            price = 3.50;
            break;

        case "Large":
        case "large":
            price = 4.25;
            break;

        case "x-large":
        case "X-Large":
            price = 5.00;
            break;

         default: 
            price = "Invalid \n";
            break;
    }

console.log("Your Coffee size is " + coffeeSize);
console.log("The Price of your coffee is: $" + price + "\n");
// ==========================================================

// Prompt 2
    console.log("Question 2 - Season Finder");
    let month = prompt("Enter a month name to know what season it belongs to!: ");
        switch(month)
        {
                case "december": 
                case "December":
                case  "january":
                case  "January":
                case  "february":
                case  "February":
                    console.log("The Season " + month + " belongs to is Winter! \n");
                    break;
                
                case "march":
                case "March":
                case "April": 
                case "april": 
                case "may":
                case "May":
                    console.log("The Season " + month + " belongs to is Spring! \n");
                    break;

                case "june":
                case "June":
                case "July":
                case "july":
                case "August": 
                case "august":
                    console.log("The Season " + month + " belongs to is Summer! \n");
                    break;

                case "september":
                case "September":
                case "october": 
                case "October": 
                case "november":
                case "November":
                    console.log("The Season " + month + " belongs to is Fall! \n");
                    break;
                
                default:
                    console.log("Invalid Answer \n");
                    break;
        }

        //=======================================================================================

        // Question 3 - Movie Rating Guide
            console.log("Question 3 - Movie Rating Guide");
            let mName = prompt("Enter a movie name: ");
            let mRating = prompt("Enter a movie rating: ");

                switch(mRating)
                {
                    case "G":
                    console.log("G (General Audiences): Suitable for all ages. Contains nothing that would offend parents for viewing by children. \n");
                    break;

                    case "PG":
                    console.log("PG (Parental Guidance Suggested): Some material may not be suitable for children. Parental guidance is recommended. \n");
                    break;

                    case "PG-13":
                        console.log("PG-13 (Parents Strongly Cautioned): Some material may be inappropriate for children under 13. \n");
                    break;

                    case "R":
                    console.log("R (Restricted): Under 17 requires accompanying parent or adult guardian. \n");
                    break;

                    case "NC-17":
                        console.log("NC-17 (No One 17 and Under Admitted): Clearly adult films. No one 17 and under is admitted, even with a parent or guardian. \n");
                    break;

                    default:
                        console.log("Invalid Answer \n");
                        break;
                }
//==================================================================================================================================
    
// Question 4 - Programming Language
    console.log("Question 4 - Programming Language");
    let pLanguage = prompt("Enter a programming language file extension: ");
        
            switch(pLanguage)
            {
                case "js":
                    console.log("Java Script \n");
                break;

                case "py":
                    console.log("Python \n");
                break;

                case "java":
                    console.log("Java \n")
                    break;
                case "cpp":
                    console.log("C++ \n");
                    break;

                case "html":
                    console.log("HTML");
                    break;

                default:
                    console.log("Invalid Entry \n");
                    break;
            }
//====================================================================

// Question 5 - Salary Bonus Calculator
    console.log("Question 5 - Salary Bonus Calculator");

        let employee = prompt("What is your employee level?: ");
        let bSalary = parseInt(prompt("What is your base Salary?: "));
        let bonus;
                switch(employee)
                {

                    case "junior":
                        bonus = bSalary * 1.05;
                        console.log("You have a 5% bonus and your bonus amount is: " + bonus);
                    break;

                    case "mid":
                        bonus = bSalary * 1.10;
                        console.log("You have a 10% bonus and your bonus amount is: " + bonus);
                    break;

                    case "senior":
                        bonus = bSalary * 1.15;
                        console.log("You have a 15% bonus and your bonus amount is: " + bonus);
                    break;

                    case "lead":
                        bonus = bSalary * 1.20;
                        console.log("You have a 20% bonus and your bonus amount is: " + bonus);
                    break;

                    default:
                        console.log("Invalid Entry! \n");
                    break;
                }
//=========================================================================================================

// Question 6 - Shipping Cost Calculator (Using Pounds)
    console.log("Question 6 - Shipping Cost Caculator");
        let sZone = prompt("What's the Shipping Zone? (local, regional, national, and international): ");
        let pounds = parseInt(prompt("What's the products weight in (LB): "));
        let costs;
                switch(sZone)
                {
                    case "local":
                        costs = 2.50 * pounds;
                            console.log("In a " + sZone + " location the price of your shipment is " + costs + "\n");
                    break;

                    case "regional":
                         costs = 3.50 * pounds;
                            console.log("In a " + sZone + " location the price of your shipment is " + costs + "\n");
                    break;

                    case "national":
                         costs = 5 * pounds;
                            console.log("In a " + sZone + " location the price of your shipment is " + costs + "\n");
                    break;

                    case "international":
                         costs = 10 * pounds;
                            console.log("In a " + sZone + " location the price of your shipment is " + costs + "\n");
                    break;

                    default:
                        console.log("Invalid entry! \n");
                        break;
                }
//==========================================================================================================================================

// Question 7 - Currency Converter
    console.log("Question 7 - Currency Converter");
        let usAmount = prompt("How much do you have in USD?: ");
            let tCurrency = prompt("What's your target currency? - (EUR, GBP, JPY, and AUD): ");
            let sCurrency;
                switch(tCurrency)
                {
                    case "EUR":
                        sCurrency = usAmount * 0.93;
                        console.log("€ EUR (Euro): " + sCurrency + "\n");
                        break;
                    
                    case "GBP":
                        sCurrency = usAmount * 0.80;
                        console.log("£ GBP (British Pound): " + sCurrency + "\n");
                        break;

                    case "JPY":
                        sCurrency = usAmount * 150.20;
                        console.log("¥ JPY (Japanese Yen): " + sCurrency + "\n");
                        break;

                    case "AUD":
                        sCurrency = usAmount * 1.52;
                        console.log("A$ AUD (Australian Dollar): " + sCurrency + "\n");
                        break;

                    default:
                        console.log("Invalid Answer! \n");
                }
//==============================================================================================================================================

// Question 8 - Parking Fee Calculator
    console.log("Question 8 - Parking Fee Calculator");
        let vType = prompt("What is your Vehicle Type?: ");
        let hParked = parseInt(prompt("How long have you parked here? - (hours): "));
        let pCost;
            switch(vType)
            {
                case "motorcycle":
                        if(hParked > 5)
                        {
                            pCost = 10 + (2*hParked);
                        }

                        else
                        {
                            pCost = 2*hParked;
                        }
                        console.log("Your parking fee cost is: " + pCost + "\n");
                break;

                case "car":
                        if(hParked > 5)
                        {
                            pCost = 10 + (3*hParked);
                        }

                        else
                        {
                            pCost = 3*hParked;
                        }
                        console.log("Your parking fee cost is: " + pCost + "\n");
                break;

                case "suv":
                       if(hParked > 5)
                    {
                         pCost = 10 + (4*hParked);
                    }

                    else
                    {
                        pCost = 4*hParked;
                    }
                    console.log("Your parking fee cost is: " + pCost + "\n");
                break;

                case "truck":
                       if(hParked > 5)
                    {
                         pCost = 10 + (5*hParked);
                    }

                    else
                    {
                        pCost = 5*hParked;
                    }
                    console.log("Your parking fee cost is: " + pCost + "\n");
                break;
                
                default:
                    console.log("Invalid Answer! \n");
                break;
            }
//===============================================================================================================================================

// Question 9 - Temperature Converter with Operations
    console.log("Question 9 - Temperature Converter with Operations");
        let tValue = parseInt(prompt("Enter the temperature value: "));
        let cType = prompt("What conversion type to do you want? - (C2F for Celsiu to Fahrenheit and F2C for Fahrenheit to Celsius: ");
        let fTemp;
            switch(cType)
            { 
                case "C2F":
                    fTemp = (tValue * 9)/5 + 32;
                    console.log("The Original Temp was " + tValue + " now it's: " + fTemp + "\n");
                    break;
                
                case "F2C":
                    fTemp = ((tValue - 32) * 5)/9;
                    console.log("The Original Temp was " + tValue + " now it's: " + fTemp + "\n");
                    break;

                default:
                console.log("Invalid Answer! \n");
                    break;
            }
//====================================================================================================================================

// Question 10 - Gym Membership Duration Calculator
    console.log("Question 10 - Gym Membership Duration Calculator");
    let pType = prompt("What's your plan type? - (monthly, quarterly, semi-annual, annual): ");
    let mRate = parseInt(prompt("What's your monthly rate?: "));
    let finalCost;

            switch(pType)
            {
                case "monthly":

                    console.log("Your monthly rate is " + mRate + " and your yearly rate is " + (mRate * 12) + "\n");
                    break;

                case "quarterly":

                    finalCost = mRate * 0.95;
                    console.log("Your monthly rate is " + finalCost + " and your yearly rate is " + (finalCost * 12) + " with a 5% discount! \n");
                    break;

                case "semi-annual":
                    finalCost = mRate * 0.9;
                    console.log("Your monthly rate is " + finalCost + " and your yearly rate is " + (finalCost * 12) + " with a 10% discount! \n");
                    break;

                case "annual":
                    finalCost = mRate * 0.8;
                    console.log("Your monthly rate is " + finalCost + " and your yearly rate is " + (finalCost * 12) + " with a 20% discount! \n");
                    break;

                default: 
                    console.log("Invalid Answer! \n");
                    break;
            }
//=============================================================================================================================
            


    