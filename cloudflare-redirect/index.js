// obent.jp(wwwなし)に来た人を www.obent.jp へ転送する
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = "www.obent.jp";
    return Response.redirect(url.toString(), 308);
  },
};
