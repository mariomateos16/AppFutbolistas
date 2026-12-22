// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  /** Pon true cuando actives el acceso anónimo y publiques firestore.rules */
  loginAnonimo: false,
  firebaseConfig : {
    apiKey: "AIzaSyA5crFp3MtPJCwyjI4uFbMmRRCuGpsH1cM",
    authDomain: "futbolistas-tema-2.firebaseapp.com",
    projectId: "futbolistas-tema-2",
    storageBucket: "futbolistas-tema-2.appspot.com",
    messagingSenderId: "570912380364",
    appId: "1:570912380364:web:ccc63a38c869183f783969"
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
