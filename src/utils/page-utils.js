function cssClassesFromUrlPath(urlPath) {
    const parts = urlPath
        .replace(/^\/|\/$/g, '')
        .split('/')
        .filter(Boolean);

    let css = 'page';
    return parts.map((part) => {
        css += `-${part}`;
        return css;
    });
}

function getPageUrl(page) {
    if (!page || !page.slug) {
        return null;
    }

    const isPost = page.__metadata.modelName === 'PostLayout';
    const slug = page.slug.startsWith('/') ? page.slug : `/${page.slug}`;
    return isPost ? `/blog${slug}` : slug;
}

function setEnvironmentVariables() {
  return {
    ...(process?.env?.URL && { URL: process.env.URL }),
  }
}


module.exports = {
    cssClassesFromUrlPath,
    getPageUrl,
    setEnvironmentVariables
};