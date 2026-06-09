public class Solution {
    public long totalWaviness(long num1, long num2) {
        String s;
        int wav=0;
        int prev,next,curr;
        while(num1<=num2){
            prev = -1;
            next = -1;
            curr = 0;
            long n = num1;
            while(n>0){
                if(curr!=next){
                    curr = (int) n%10;
                    n=n/10;
                }
                next = (int) n%10;
                n/=10;

                if(prev!=-1 && curr>prev && curr>next){
                    wav++;
                }else if(prev!=-1 && curr<prev && curr<next){
                    wav++;
                }
                prev = curr;
                curr = next;
            }
            num1++;
        }
        return wav;
    }

  public static void main(String[] args) {
    long num1 = 2549294942L;
    long num2 = 5067104447L;
    System.out.println(new Solution().totalWaviness(num1,num2));
  }
}
