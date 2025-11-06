const base = {
    get() {
        return {
            url : "http://localhost:8080/springboot6n34d35j/",
            name: "springboot6n34d35j",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/springboot6n34d35j/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "基于高性能计算中心的高性能集群共享平台"
        } 
    }
}
export default base
