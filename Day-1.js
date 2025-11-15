//Question 1

function reverse(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }
  return reversed;
}

console.log(reverse("hello"));

//Question 2

function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

console.log(sumArray([1,2,3,4]));

//Question 3

function largest(nums) {
  let max = [0];
  for (let i = 1; i <= nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }
  return max;
}

console.log(largest([10, 5, 20, 3]));

//Question 4 

function isPalindrome(word) {
  let splitWord = word.split("");  
  let reversed = word.split("").reverse();

  function isSameArray(arr,arr1){
    if(arr.length == arr1.length){
        for (let i = 0; i < arr.length; i++) {
            if(arr[i] == arr1[i]){
                return true;
            } else {
                return false;
            }
        }
    } else{
        return false;
    }
  }
  
  if (isSameArray(reversed , splitWord)) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("naman"));

//Question 5

function countVowels(str) {
  let vowels = ["a","e","i","o","u"];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i]) == true)
      count++;
  }
  return count;
}

console.log(countVowels("javascript"));

//Question 6

function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    
    if(!result.includes(arr[i])){
        result.push(arr[i])
    } 
  }
  return result;
}

console.log(removeDuplicates([1,2,2,3,4,4]));

//Question 7

function interest(p, r, t) {
  let result = (p * r * t) / 100;
  console.log(result);
}

interest(1000, 5, 2);


//Question 8

function countChar(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] == char) {
      count++;
    }
  }
  return count;
}

console.log(countChar("banana", "a"));

//Question 9 

function check(num) {
  if (num % 2 == 0) return "Even";
  else return "Odd";
}

console.log(check(11));
