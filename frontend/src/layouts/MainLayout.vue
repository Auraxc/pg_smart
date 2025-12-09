<template>
  <div class="flex h-screen bg-slate-900 text-slate-200 font-sans">
    <!-- Sidebar -->
    <aside class="w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
      <div class="p-6 flex items-center gap-3 border-b border-slate-800">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span class="text-xl font-bold text-white tracking-tight">PG Smart</span>
      </div>
      
      <nav class="flex-1 p-4 space-y-1">
        <div class="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Platform
        </div>
        <router-link 
          to="/" 
          class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
          :class="$route.name === 'dashboard' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <LayoutGridIcon class="w-5 h-5" />
          Dashboard
        </router-link>
        
        <div class="mt-6 px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Tools
        </div>
        <a href="#" class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all opacity-50 cursor-not-allowed">
          <SettingsIcon class="w-5 h-5" />
          Config Optimization
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all opacity-50 cursor-not-allowed">
          <SearchIcon class="w-5 h-5" />
          Slow Query Analysis
        </a>
      </nav>
      
      <div class="p-4 border-t border-slate-800">
        <div class="flex items-center gap-3 px-4 py-2">
          <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
            AD
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-white truncate">Admin User</p>
            <p class="text-xs text-slate-500 truncate">admin@pgsmart.io</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden bg-slate-900">
      <!-- Header -->
      <header class="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-10 sticky top-0">
        <div class="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <!-- Breadcrumbs -->
          <nav class="flex" aria-label="Breadcrumb">
            <ol class="flex items-center space-x-2">
              <li>
                <router-link to="/" class="text-slate-400 hover:text-white transition-colors">
                  <HomeIcon class="w-4 h-4" />
                </router-link>
              </li>
              <li v-if="$route.name !== 'dashboard'" class="flex items-center">
                <ChevronRightIcon class="w-4 h-4 text-slate-600 mx-2" />
                <span class="text-sm font-medium text-white">
                  {{ $route.name === 'monitor' ? 'Monitor Detail' : $route.name }}
                </span>
              </li>
            </ol>
          </nav>
          
          <div class="flex items-center space-x-4">
            <button class="p-2 text-slate-400 hover:text-white transition-colors relative">
              <BellIcon class="w-5 h-5" />
              <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-auto p-6 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <div class="max-w-7xl mx-auto">
          <router-view></router-view>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { LayoutGridIcon, SettingsIcon, SearchIcon, HomeIcon, ChevronRightIcon, BellIcon } from 'lucide-vue-next';
</script>
