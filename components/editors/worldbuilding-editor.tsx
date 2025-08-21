'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Map, Sparkles, Clock, Users, Globe } from 'lucide-react';

export function WorldbuildingEditor() {
  const [worldData, setWorldData] = useState({
    name: '艾泽拉斯大陆',
    timePeriod: '平行世界的中世纪',
    geography: '',
    magicSystem: '',
    society: '',
    history: ''
  });

  return (
    <div className="h-full flex flex-col p-6">
      <Tabs defaultValue="overview" className="flex-1">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">
            <Globe className="w-4 h-4 mr-2" />
            总览
          </TabsTrigger>
          <TabsTrigger value="geography">
            <Map className="w-4 h-4 mr-2" />
            地理
          </TabsTrigger>
          <TabsTrigger value="magic">
            <Sparkles className="w-4 h-4 mr-2" />
            魔法体系
          </TabsTrigger>
          <TabsTrigger value="society">
            <Users className="w-4 h-4 mr-2" />
            社会
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="w-4 h-4 mr-2" />
            历史
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>世界概览</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="world-name">世界名称</Label>
                <Input
                  id="world-name"
                  value={worldData.name}
                  onChange={(e) => setWorldData({...worldData, name: e.target.value})}
                  placeholder="输入世界的名称"
                />
              </div>
              
              <div>
                <Label htmlFor="time-period">时代背景</Label>
                <Input
                  id="time-period"
                  value={worldData.timePeriod}
                  onChange={(e) => setWorldData({...worldData, timePeriod: e.target.value})}
                  placeholder="例如：中世纪、未来、现代"
                />
              </div>
              
              <div>
                <Label htmlFor="overview-desc">世界描述</Label>
                <Textarea
                  id="overview-desc"
                  className="min-h-[200px]"
                  placeholder="描述这个世界的整体特征..."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="geography" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>地理环境</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>地图预览</Label>
                  <div className="border-2 border-dashed rounded-lg h-64 flex items-center justify-center bg-muted/30">
                    <div className="text-center">
                      <Map className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">点击上传地图或使用AI生成</p>
                      <div className="mt-2 space-x-2">
                        <Button size="sm" variant="outline">上传地图</Button>
                        <Button size="sm">AI生成</Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label>主要大陆</Label>
                  <Textarea placeholder="列出主要的大陆名称" />
                </div>
                
                <div>
                  <Label>重要城市</Label>
                  <Textarea placeholder="列出重要的城市" />
                </div>
                
                <div className="col-span-2">
                  <Label>地理特征</Label>
                  <Textarea 
                    className="min-h-[150px]"
                    placeholder="描述山脉、河流、森林等地理特征..." 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="magic" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>魔法体系</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>魔法来源</Label>
                <Input placeholder="例如：元素之力、精神力、神力" />
              </div>
              
              <div>
                <Label>魔法类型</Label>
                <Textarea placeholder="列出不同的魔法流派或类型" />
              </div>
              
              <div>
                <Label>使用限制</Label>
                <Textarea placeholder="描述魔法的限制和代价" />
              </div>
              
              <div>
                <Label>魔法与社会</Label>
                <Textarea 
                  className="min-h-[150px]"
                  placeholder="魔法如何影响社会结构和日常生活..." 
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="society" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>社会结构</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>政治体系</Label>
                <Input placeholder="例如：君主制、共和制、部落制" />
              </div>
              
              <div>
                <Label>社会阶层</Label>
                <Textarea placeholder="描述社会的阶层划分" />
              </div>
              
              <div>
                <Label>经济体系</Label>
                <Textarea placeholder="描述经济运作方式和主要产业" />
              </div>
              
              <div>
                <Label>文化与宗教</Label>
                <Textarea 
                  className="min-h-[150px]"
                  placeholder="描述主要的文化特征和宗教信仰..." 
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>历史年表</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" className="w-full">
                  + 添加历史事件
                </Button>
                
                <div className="space-y-2">
                  <div className="border rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">第一纪元 - 魔法觉醒</p>
                        <p className="text-sm text-muted-foreground">1000年前</p>
                        <p className="text-sm mt-1">人类首次发现并掌握魔法的使用方法...</p>
                      </div>
                      <Button size="sm" variant="ghost">编辑</Button>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">第二纪元 - 帝国崛起</p>
                        <p className="text-sm text-muted-foreground">500年前</p>
                        <p className="text-sm mt-1">统一的魔法帝国建立，开启了黄金时代...</p>
                      </div>
                      <Button size="sm" variant="ghost">编辑</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}