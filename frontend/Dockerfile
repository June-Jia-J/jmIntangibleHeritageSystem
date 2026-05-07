# 纯静态前端，直接使用 Nginx 托管
FROM nginx:alpine

WORKDIR /usr/share/nginx/html

# 复制静态资源
COPY index.html list.html detail.html about.html ./
COPY css/ css/
COPY js/ js/
COPY data/ data/
COPY images/ images/
COPY media/ media/
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
