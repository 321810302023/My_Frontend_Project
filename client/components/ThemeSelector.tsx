import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "@/hooks/useTheme";
import { Palette, Check, ChevronDown, Sun, Moon, Sparkles, Leaf, Waves, Image } from "lucide-react";

export default function ThemeSelector() {
  const { currentTheme, setTheme, themes } = useTheme();

  // Categorize themes
  const themeCategories = {
    light: themes.filter(t => t.type !== 'image' && ['blue', 'emerald', 'orange', 'rose', 'mint', 'coral', 'lavender', 'autumn'].includes(t.id)),
    dark: themes.filter(t => t.type !== 'image' && ['cyber', 'galaxy', 'midnight'].includes(t.id)),
    nature: themes.filter(t => t.type !== 'image' && ['forest', 'sunset'].includes(t.id)),
    classic: themes.filter(t => t.type !== 'image' && ['purple', 'slate'].includes(t.id)),
    image: themes.filter(t => t.type === 'image')
  };

  const ThemePreview = ({ theme }: { theme: any }) => (
    <div className="flex items-center gap-3 w-full">
      <div className="w-8 h-5 rounded flex overflow-hidden">
        <div className={`flex-1 bg-gradient-to-r ${theme.colors.primary}`}></div>
        <div className={`w-2 bg-${theme.colors.backgroundSecondary}`}></div>
      </div>
      <div className="flex-1 text-left">
        <div className="font-medium text-sm flex items-center gap-1">
          {theme.name}
          {currentTheme.id === theme.id && (
            <Check className="w-3 h-3 text-green-600" />
          )}
        </div>
        <div className="text-xs text-slate-500 truncate">
          {theme.description}
        </div>
      </div>
    </div>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Palette className="w-4 h-4 mr-2" />
          Themes
          <ChevronDown className="w-3 h-3 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Palette className="w-4 h-4" />
          Choose Theme
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* Light Themes */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-2">
            <Sun className="w-4 h-4" />
            Light Themes
            <Badge variant="outline" className="ml-auto text-xs">
              {themeCategories.light.length}
            </Badge>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-72">
            <ScrollArea className="h-64">
              {themeCategories.light.map((theme) => (
                <DropdownMenuItem
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  className={`p-3 cursor-pointer ${
                    currentTheme.id === theme.id ? "bg-blue-50" : ""
                  }`}
                >
                  <ThemePreview theme={theme} />
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        {/* Dark Themes */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-2">
            <Moon className="w-4 h-4" />
            Dark Themes
            <Badge variant="outline" className="ml-auto text-xs">
              {themeCategories.dark.length}
            </Badge>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-72">
            {themeCategories.dark.map((theme) => (
              <DropdownMenuItem
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`p-3 cursor-pointer ${
                  currentTheme.id === theme.id ? "bg-blue-50" : ""
                }`}
              >
                <ThemePreview theme={theme} />
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        {/* Nature Themes */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-2">
            <Leaf className="w-4 h-4" />
            Nature Themes
            <Badge variant="outline" className="ml-auto text-xs">
              {themeCategories.nature.length}
            </Badge>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-72">
            {themeCategories.nature.map((theme) => (
              <DropdownMenuItem
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`p-3 cursor-pointer ${
                  currentTheme.id === theme.id ? "bg-blue-50" : ""
                }`}
              >
                <ThemePreview theme={theme} />
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        {/* Classic Themes */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Classic Themes
            <Badge variant="outline" className="ml-auto text-xs">
              {themeCategories.classic.length}
            </Badge>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-72">
            {themeCategories.classic.map((theme) => (
              <DropdownMenuItem
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`p-3 cursor-pointer ${
                  currentTheme.id === theme.id ? "bg-blue-50" : ""
                }`}
              >
                <ThemePreview theme={theme} />
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        {/* Image Themes */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-2">
            <Image className="w-4 h-4" />
            Image Themes
            <Badge variant="outline" className="ml-auto text-xs bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 border-purple-200">
              {themeCategories.image.length}
            </Badge>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-72">
            <ScrollArea className="h-64">
              {themeCategories.image.map((theme) => (
                <DropdownMenuItem
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  className={`p-3 cursor-pointer ${
                    currentTheme.id === theme.id ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="w-8 h-5 rounded flex overflow-hidden relative">
                      <div
                        className="flex-1 bg-gradient-to-r opacity-80"
                        style={{
                          backgroundImage: theme.backgroundImage,
                          backgroundSize: 'cover'
                        }}
                      ></div>
                      <div className={`w-2 bg-${theme.colors.backgroundSecondary}`}></div>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-medium text-sm flex items-center gap-1">
                        {theme.name}
                        {currentTheme.id === theme.id && (
                          <Check className="w-3 h-3 text-green-600" />
                        )}
                        <Image className="w-3 h-3 text-purple-500" />
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {theme.description}
                      </div>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        <div className="p-3 bg-slate-50 rounded-lg border mx-2 my-2">
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Current:</strong> {currentTheme.name} - {currentTheme.description}
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
