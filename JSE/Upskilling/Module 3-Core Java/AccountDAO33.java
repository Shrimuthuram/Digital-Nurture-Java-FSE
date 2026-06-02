import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

class AccountDAO33{
    private Connection conn;

    public AccountDAO() throws SQLException, ClassNotFoundException {
        Class.forName("org.sqlite.JDBC");
        conn = DriverManager.getConnection("jdbc:sqlite:bank.db");
    }

    public void transfer(int fromId, int toId, double amount) {
        try {
            conn.setAutoCommit(false);

            String debitSQL = "UPDATE accounts SET balance = balance - ? WHERE id = ?";
            String creditSQL = "UPDATE accounts SET balance = balance + ? WHERE id = ?";

            try (PreparedStatement debitStmt = conn.prepareStatement(debitSQL);
                 PreparedStatement creditStmt = conn.prepareStatement(creditSQL)) {

                debitStmt.setDouble(1, amount);
                debitStmt.setInt(2, fromId);
                debitStmt.executeUpdate();

                creditStmt.setDouble(1, amount);
                creditStmt.setInt(2, toId);
                creditStmt.executeUpdate();

                conn.commit();
                System.out.println("Transfer successful: " + amount + " from Account " + fromId + " to Account " + toId);
            } catch (SQLException e) {
                conn.rollback();
                System.out.println("Transfer failed, transaction rolled back: " + e.getMessage());
            } finally {
                conn.setAutoCommit(true);
            }
        } catch (SQLException e) {
            System.out.println("Transaction error: " + e.getMessage());
        }
    }

    public void closeConnection() {
        try {
            if (conn != null) conn.close();
        } catch (SQLException e) {
            System.out.println("Closing error: " + e.getMessage());
        }
    }
}

public class JdbcTransactionDemo {
    public static void main(String[] args) {
        try {
            AccountDAO dao = new AccountDAO();

            // Simulate transfer of 100.0 from account 1 to account 2
            dao.transfer(1, 2, 100.0);

            dao.closeConnection();
        } catch (Exception e) {
            System.out.println("Database error: " + e.getMessage());
        }
    }
}
