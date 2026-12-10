# Flaky zoo

A small project whose tests have known answers, used to check Flakeboard. labels.json says what each test should be classified as.

Run the suite with `npm test`. The JUnit file goes to junit.xml, or to `$JUNIT_FILE` if set.

On GitHub, the tests workflow runs the suite three times per job on Linux and Windows twice an hour and uploads the results with the Flakeboard report action (copied into .github/actions/flakeboard-report). The heartbeat workflow commits heartbeat.txt every two hours, so the scheduled runs are spread across many commits. The burst workflow, run by hand, does the same thing faster: it makes a commit, runs the tests twice on it, and repeats, planting the pricing break partway through. It needs a `FLAKEBOARD_URL` variable and a `FLAKEBOARD_TOKEN` secret.
