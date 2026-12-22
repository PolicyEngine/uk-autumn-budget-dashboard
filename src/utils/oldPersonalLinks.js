/**
 * Links shared before December 2025 can carry a `personal` parameter that this
 * page no longer reads. This script takes it out of the address. It runs inline
 * in the document head, before any other script reads the address.
 */
export const DROP_OLD_PERSONAL_PARAM = `(function () {
  var params = new URLSearchParams(window.location.search);
  if (!params.has('personal')) return;
  params.delete('personal');
  var query = params.toString();
  window.history.replaceState(
    null,
    '',
    window.location.pathname + (query ? '?' + query : '') + window.location.hash
  );
})();`;
