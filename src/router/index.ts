import { createRouter, createWebHistory } from 'vue-router'

import AnswerPage from '../pages/AnswerPage.vue'
import CardPreviewPage from '../pages/CardPreviewPage.vue'
import ErrorPage from '../pages/ErrorPage.vue'
import FeedPage from '../pages/FeedPage.vue'
import LinkReadyPage from '../pages/LinkReadyPage.vue'
import LoadingPage from '../pages/LoadingPage.vue'
import ProfileOwnerPage from '../pages/ProfileOwnerPage.vue'
import ProfilePublicPage from '../pages/ProfilePublicPage.vue'
import RatingPage from '../pages/RatingPage.vue'
import SearchResultsPage from '../pages/SearchResultsPage.vue'
import SendConfessionPage from '../pages/SendConfessionPage.vue'
import StartPage from '../pages/StartPage.vue'
import SuccessPage from '../pages/SuccessPage.vue'
import UsernamePage from '../pages/UsernamePage.vue'

const routes = [
  { path: '/', name: 'start', component: StartPage },
  { path: '/username', name: 'username', component: UsernamePage },
  { path: '/loading', name: 'loading', component: LoadingPage },
  { path: '/link-ready', name: 'link-ready', component: LinkReadyPage },
  { path: '/card-preview', name: 'card-preview', component: CardPreviewPage },
  { path: '/answer', name: 'answer', component: AnswerPage },
  { path: '/send-confession', name: 'send-confession', component: SendConfessionPage },
  { path: '/search-results', name: 'search-results', component: SearchResultsPage },
  { path: '/rating', name: 'rating', component: RatingPage },
  { path: '/feed', name: 'feed', component: FeedPage },
  { path: '/profile-public', name: 'profile-public', component: ProfilePublicPage },
  { path: '/profile-owner', name: 'profile-owner', component: ProfileOwnerPage },
  { path: '/error', name: 'error', component: ErrorPage },
  { path: '/success', name: 'success', component: SuccessPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export default router
