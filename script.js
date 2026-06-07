         export function  digits (num)
        {
         
                let nums = String(num);
               
                let sum = 0;
           
                console.log("The number is : ",nums)

        
        //adding the digits in the number
                for (let i=0; i<nums.length; i++)
        {
            
            sum+=Number(nums.substr(i,1))

        }

                console.log("Sum of the digits of the number :-", nums, "is = ", sum)

        // Prime or not
            let count = 0;
        for (let i = 1; i<=num; i++)
        {
           if (num % i ==0) 
                count+=1;

        }

        if ( count == 2 )
        console.log("Number is primne :", nums);

        else
             console.log("Number is NOT primne :", nums);


        //Armstrong number

         sum = 0

                

                  for (let i=0; i<nums.length; i++)
        {
            
            sum+=(Number(nums.substr(i,1))**3)

            

        }

        if (sum==num)
        {
        console.log("The number ", num, "is Armstrong number",sum)
        }
        else
        console.log("The number ", num, "is NOT AN Armstrong number",sum)
                
 
        
        //Factors
console.log("The factors for number : ", nums)
        for (let i=1; i<=num; i++)
{
        if (num % i == 0)
        {
                console.log(i,",")
        }

}
}