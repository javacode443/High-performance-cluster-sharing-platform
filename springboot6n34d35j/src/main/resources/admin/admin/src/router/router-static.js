import Vue from 'vue';
//配置路由
import VueRouter from 'vue-router'
Vue.use(VueRouter);
//1.创建组件
import Index from '@/views/index'
import Home from '@/views/home'
import Login from '@/views/login'
import NotFound from '@/views/404'
import UpdatePassword from '@/views/update-password'
import pay from '@/views/pay'
import register from '@/views/register'
import center from '@/views/center'
    import news from '@/views/modules/news/list'
    import aboutus from '@/views/modules/aboutus/list'
    import ketifenlei from '@/views/modules/ketifenlei/list'
    import jiaoshi from '@/views/modules/jiaoshi/list'
    import ketirenwu from '@/views/modules/ketirenwu/list'
    import discusswenzhangxinxi from '@/views/modules/discusswenzhangxinxi/list'
    import discusschengguozhanshi from '@/views/modules/discusschengguozhanshi/list'
    import renwutijiao from '@/views/modules/renwutijiao/list'
    import systemintro from '@/views/modules/systemintro/list'
    import wenzhangleibie from '@/views/modules/wenzhangleibie/list'
    import yonghu from '@/views/modules/yonghu/list'
    import shenqingbiaobiaodan from '@/views/modules/shenqingbiaobiaodan/list'
    import wenzhangxinxi from '@/views/modules/wenzhangxinxi/list'
    import discussketirenwu from '@/views/modules/discussketirenwu/list'
    import config from '@/views/modules/config/list'
    import chengguozhanshi from '@/views/modules/chengguozhanshi/list'
    import newstype from '@/views/modules/newstype/list'


//2.配置路由   注意：名字
export const routes = [{
    path: '/',
    name: '系统首页',
    component: Index,
    children: [{
      // 这里不设置值，是把main作为默认页面
      path: '/',
      name: '系统首页',
      component: Home,
      meta: {icon:'', title:'center', affix: true}
    }, {
      path: '/updatePassword',
      name: '修改密码',
      component: UpdatePassword,
      meta: {icon:'', title:'updatePassword'}
    }, {
      path: '/pay',
      name: '支付',
      component: pay,
      meta: {icon:'', title:'pay'}
    }, {
      path: '/center',
      name: '个人信息',
      component: center,
      meta: {icon:'', title:'center'}
    }
      ,{
	path: '/news',
        name: '公告资讯',
        component: news
      }
      ,{
	path: '/aboutus',
        name: '关于我们',
        component: aboutus
      }
      ,{
	path: '/ketifenlei',
        name: '课题分类',
        component: ketifenlei
      }
      ,{
	path: '/jiaoshi',
        name: '教师',
        component: jiaoshi
      }
      ,{
	path: '/ketirenwu',
        name: '课题任务',
        component: ketirenwu
      }
      ,{
	path: '/discusswenzhangxinxi',
        name: '文章信息评论',
        component: discusswenzhangxinxi
      }
      ,{
	path: '/discusschengguozhanshi',
        name: '成果展示评论',
        component: discusschengguozhanshi
      }
      ,{
	path: '/renwutijiao',
        name: '任务提交',
        component: renwutijiao
      }
      ,{
	path: '/systemintro',
        name: '系统简介',
        component: systemintro
      }
      ,{
	path: '/wenzhangleibie',
        name: '文章类别',
        component: wenzhangleibie
      }
      ,{
	path: '/yonghu',
        name: '用户',
        component: yonghu
      }
      ,{
	path: '/shenqingbiaobiaodan',
        name: '申请表表单',
        component: shenqingbiaobiaodan
      }
      ,{
	path: '/wenzhangxinxi',
        name: '文章信息',
        component: wenzhangxinxi
      }
      ,{
	path: '/discussketirenwu',
        name: '课题任务评论',
        component: discussketirenwu
      }
      ,{
	path: '/config',
        name: '轮播图管理',
        component: config
      }
      ,{
	path: '/chengguozhanshi',
        name: '成果展示',
        component: chengguozhanshi
      }
      ,{
	path: '/newstype',
        name: '公告资讯分类',
        component: newstype
      }
    ]
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: {icon:'', title:'login'}
  },
  {
    path: '/register',
    name: 'register',
    component: register,
    meta: {icon:'', title:'register'}
  },
  {
    path: '*',
    component: NotFound
  }
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
  mode: 'hash',
  /*hash模式改为history*/
  routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
   return originalPush.call(this, location).catch(err => err)
}
export default router;
