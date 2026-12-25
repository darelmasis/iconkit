import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SidebarIconLight as SidebarIconLightClassic, SidebarIconRegular as SidebarIconRegularClassic, SidebarIconSolid as SidebarIconSolidClassic, SidebarIconThin as SidebarIconThinClassic } from "../static/classic/s.js";
import { SidebarIconDefault as SidebarIconDefaultDuotone, SidebarIconLight as SidebarIconLightDuotone, SidebarIconRegular as SidebarIconRegularDuotone, SidebarIconThin as SidebarIconThinDuotone } from "../static/duotone/s.js";
import { SidebarIconDuoRegular as SidebarIconDuoRegularJelly, SidebarIconFillRegular as SidebarIconFillRegularJelly, SidebarIconRegular as SidebarIconRegularJelly } from "../static/jelly/s.js";
import { SidebarIconLight as SidebarIconLightSharp, SidebarIconRegular as SidebarIconRegularSharp, SidebarIconSolid as SidebarIconSolidSharp, SidebarIconThin as SidebarIconThinSharp } from "../static/sharp/s.js";
import { SidebarIconLight as SidebarIconLightSharpDuotone, SidebarIconRegular as SidebarIconRegularSharpDuotone, SidebarIconSolid as SidebarIconSolidSharpDuotone, SidebarIconThin as SidebarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SidebarIconLightClassic,
    "regular": SidebarIconRegularClassic,
    "solid": SidebarIconSolidClassic,
    "thin": SidebarIconThinClassic,
  },
  "duotone": {
    "default": SidebarIconDefaultDuotone,
    "light": SidebarIconLightDuotone,
    "regular": SidebarIconRegularDuotone,
    "thin": SidebarIconThinDuotone,
  },
  "jelly": {
    "duo-regular": SidebarIconDuoRegularJelly,
    "fill-regular": SidebarIconFillRegularJelly,
    "regular": SidebarIconRegularJelly,
  },
  "sharp": {
    "light": SidebarIconLightSharp,
    "regular": SidebarIconRegularSharp,
    "solid": SidebarIconSolidSharp,
    "thin": SidebarIconThinSharp,
  },
  "sharp-duotone": {
    "light": SidebarIconLightSharpDuotone,
    "regular": SidebarIconRegularSharpDuotone,
    "solid": SidebarIconSolidSharpDuotone,
    "thin": SidebarIconThinSharpDuotone,
  },
};

export const SidebarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
