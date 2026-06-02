public class OperatorPrecedence8 {
    public static void main(String[] args) {
        int result1 = 10 + 5 * 2;
        int result2 = (10 + 5) * 2;
        int result3 = 20 / 5 + 3 * 2;
        int result4 = 100 - 20 / 2 + 5;

        System.out.println("10 + 5 * 2 = " + result1);
        System.out.println("(10 + 5) * 2 = " + result2);
        System.out.println("20 / 5 + 3 * 2 = " + result3);
        System.out.println("100 - 20 / 2 + 5 = " + result4);
    }
}
