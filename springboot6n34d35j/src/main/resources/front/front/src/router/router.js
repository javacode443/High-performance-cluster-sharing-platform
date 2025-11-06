import VueRouter from 'vue-router'

//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import jiaoshiList from '../pages/jiaoshi/list'
import jiaoshiDetail from '../pages/jiaoshi/detail'
import jiaoshiAdd from '../pages/jiaoshi/add'
import wenzhangleibieList from '../pages/wenzhangleibie/list'
import wenzhangleibieDetail from '../pages/wenzhangleibie/detail'
import wenzhangleibieAdd from '../pages/wenzhangleibie/add'
import ketifenleiList from '../pages/ketifenlei/list'
import ketifenleiDetail from '../pages/ketifenlei/detail'
import ketifenleiAdd from '../pages/ketifenlei/add'
import wenzhangxinxiList from '../pages/wenzhangxinxi/list'
import wenzhangxinxiDetail from '../pages/wenzhangxinxi/detail'
import wenzhangxinxiAdd from '../pages/wenzhangxinxi/add'
import shenqingbiaobiaodanList from '../pages/shenqingbiaobiaodan/list'
import shenqingbiaobiaodanDetail from '../pages/shenqingbiaobiaodan/detail'
import shenqingbiaobiaodanAdd from '../pages/shenqingbiaobiaodan/add'
import ketirenwuList from '../pages/ketirenwu/list'
import ketirenwuDetail from '../pages/ketirenwu/detail'
import ketirenwuAdd from '../pages/ketirenwu/add'
import renwutijiaoList from '../pages/renwutijiao/list'
import renwutijiaoDetail from '../pages/renwutijiao/detail'
import renwutijiaoAdd from '../pages/renwutijiao/add'
import chengguozhanshiList from '../pages/chengguozhanshi/list'
import chengguozhanshiDetail from '../pages/chengguozhanshi/detail'
import chengguozhanshiAdd from '../pages/chengguozhanshi/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'
import systemintroList from '../pages/systemintro/list'
import systemintroDetail from '../pages/systemintro/detail'
import systemintroAdd from '../pages/systemintro/add'
import discusswenzhangxinxiList from '../pages/discusswenzhangxinxi/list'
import discusswenzhangxinxiDetail from '../pages/discusswenzhangxinxi/detail'
import discusswenzhangxinxiAdd from '../pages/discusswenzhangxinxi/add'
import discussketirenwuList from '../pages/discussketirenwu/list'
import discussketirenwuDetail from '../pages/discussketirenwu/detail'
import discussketirenwuAdd from '../pages/discussketirenwu/add'
import discusschengguozhanshiList from '../pages/discusschengguozhanshi/list'
import discusschengguozhanshiDetail from '../pages/discusschengguozhanshi/detail'
import discusschengguozhanshiAdd from '../pages/discusschengguozhanshi/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'jiaoshi',
					component: jiaoshiList
				},
				{
					path: 'jiaoshiDetail',
					component: jiaoshiDetail
				},
				{
					path: 'jiaoshiAdd',
					component: jiaoshiAdd
				},
				{
					path: 'wenzhangleibie',
					component: wenzhangleibieList
				},
				{
					path: 'wenzhangleibieDetail',
					component: wenzhangleibieDetail
				},
				{
					path: 'wenzhangleibieAdd',
					component: wenzhangleibieAdd
				},
				{
					path: 'ketifenlei',
					component: ketifenleiList
				},
				{
					path: 'ketifenleiDetail',
					component: ketifenleiDetail
				},
				{
					path: 'ketifenleiAdd',
					component: ketifenleiAdd
				},
				{
					path: 'wenzhangxinxi',
					component: wenzhangxinxiList
				},
				{
					path: 'wenzhangxinxiDetail',
					component: wenzhangxinxiDetail
				},
				{
					path: 'wenzhangxinxiAdd',
					component: wenzhangxinxiAdd
				},
				{
					path: 'shenqingbiaobiaodan',
					component: shenqingbiaobiaodanList
				},
				{
					path: 'shenqingbiaobiaodanDetail',
					component: shenqingbiaobiaodanDetail
				},
				{
					path: 'shenqingbiaobiaodanAdd',
					component: shenqingbiaobiaodanAdd
				},
				{
					path: 'ketirenwu',
					component: ketirenwuList
				},
				{
					path: 'ketirenwuDetail',
					component: ketirenwuDetail
				},
				{
					path: 'ketirenwuAdd',
					component: ketirenwuAdd
				},
				{
					path: 'renwutijiao',
					component: renwutijiaoList
				},
				{
					path: 'renwutijiaoDetail',
					component: renwutijiaoDetail
				},
				{
					path: 'renwutijiaoAdd',
					component: renwutijiaoAdd
				},
				{
					path: 'chengguozhanshi',
					component: chengguozhanshiList
				},
				{
					path: 'chengguozhanshiDetail',
					component: chengguozhanshiDetail
				},
				{
					path: 'chengguozhanshiAdd',
					component: chengguozhanshiAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
				{
					path: 'systemintro',
					component: systemintroList
				},
				{
					path: 'systemintroDetail',
					component: systemintroDetail
				},
				{
					path: 'systemintroAdd',
					component: systemintroAdd
				},
				{
					path: 'discusswenzhangxinxi',
					component: discusswenzhangxinxiList
				},
				{
					path: 'discusswenzhangxinxiDetail',
					component: discusswenzhangxinxiDetail
				},
				{
					path: 'discusswenzhangxinxiAdd',
					component: discusswenzhangxinxiAdd
				},
				{
					path: 'discussketirenwu',
					component: discussketirenwuList
				},
				{
					path: 'discussketirenwuDetail',
					component: discussketirenwuDetail
				},
				{
					path: 'discussketirenwuAdd',
					component: discussketirenwuAdd
				},
				{
					path: 'discusschengguozhanshi',
					component: discusschengguozhanshiList
				},
				{
					path: 'discusschengguozhanshiDetail',
					component: discusschengguozhanshiDetail
				},
				{
					path: 'discusschengguozhanshiAdd',
					component: discusschengguozhanshiAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
