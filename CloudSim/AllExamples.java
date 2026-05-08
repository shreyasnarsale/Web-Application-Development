package org.cloudbus.cloudsim.examples;

public class AllExamples {

    public static void main(String[] args) {

        System.out.println("========== STARTING ALL CLOUDSIM EXAMPLES ==========\n");

        runExample("CloudSimExample1", () -> CloudSimExample1.main(args));
        runExample("CloudSimExample2", () -> CloudSimExample2.main(args));
        runExample("CloudSimExample3", () -> CloudSimExample3.main(args));
        runExample("CloudSimExample4", () -> CloudSimExample4.main(args));
        runExample("CloudSimExample5", () -> CloudSimExample5.main(args));
        runExample("CloudSimExample6", () -> CloudSimExample6.main(args));
        runExample("CloudSimExample7", () -> CloudSimExample7.main(args));
        runExample("CloudSimExample8", () -> CloudSimExample8.main(args));

        System.out.println("\n========== ALL EXAMPLES FINISHED ==========");
    }

    // Helper method to format output nicely
    private static void runExample(String name, Runnable example) {
        System.out.println("\n==============================================");
        System.out.println(" RUNNING: " + name);
        System.out.println("==============================================\n");

        try {
            example.run();
        } catch (Exception e) {
            System.out.println("Error running " + name);
            e.printStackTrace();
        }

        System.out.println("\n==============================================");
        System.out.println(" FINISHED: " + name);
        System.out.println("==============================================\n");
    }
}
