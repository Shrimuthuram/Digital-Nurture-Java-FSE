import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcStudentDemo31 {
    public static void main(String[] args) {
        Connection conn = null;
        Statement stmt = null;

        try {
            Class.forName("org.sqlite.JDBC"); 

            conn = DriverManager.getConnection("jdbc:sqlite:students.db");

            stmt = conn.createStatement();

            String sql = "SELECT id, name, age FROM students";
            ResultSet rs = stmt.executeQuery(sql);

            System.out.println("Students Table:");
            while (rs.next()) {
                int id = rs.getInt("id");
                String name = rs.getString("name");
                int age = rs.getInt("age");
                System.out.println("ID: " + id + ", Name: " + name + ", Age: " + age);
            }

            rs.close();
            stmt.close();
            conn.close();

        } catch (Exception e) {
            System.out.println("Database error: " + e.getMessage());
        }
    }
}
