# Request retry demo

A JavaScript model for safely retrying a profile update when the original response is lost. Each request key is scoped to a user. An identical retry returns the saved result, a conflicting payload returns 409 and invalid input returns 400. Each new accepted update increments the profile version once.

## Run the checks

```sh
node retry.cjs
```

The script performs seven assertions and needs no dependencies. The example uses an in-memory store in one process. A production API would need durable storage and a transaction covering both the update and the saved response.
