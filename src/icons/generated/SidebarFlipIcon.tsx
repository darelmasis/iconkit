import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SidebarFlipIconLight as SidebarFlipIconLightClassic, SidebarFlipIconRegular as SidebarFlipIconRegularClassic, SidebarFlipIconSolid as SidebarFlipIconSolidClassic, SidebarFlipIconThin as SidebarFlipIconThinClassic } from "../static/classic/s.js";
import { SidebarFlipIconDefault as SidebarFlipIconDefaultDuotone, SidebarFlipIconLight as SidebarFlipIconLightDuotone, SidebarFlipIconRegular as SidebarFlipIconRegularDuotone, SidebarFlipIconThin as SidebarFlipIconThinDuotone } from "../static/duotone/s.js";
import { SidebarFlipIconDuoRegular as SidebarFlipIconDuoRegularJelly, SidebarFlipIconFillRegular as SidebarFlipIconFillRegularJelly, SidebarFlipIconRegular as SidebarFlipIconRegularJelly } from "../static/jelly/s.js";
import { SidebarFlipIconLight as SidebarFlipIconLightSharp, SidebarFlipIconRegular as SidebarFlipIconRegularSharp, SidebarFlipIconSolid as SidebarFlipIconSolidSharp, SidebarFlipIconThin as SidebarFlipIconThinSharp } from "../static/sharp/s.js";
import { SidebarFlipIconLight as SidebarFlipIconLightSharpDuotone, SidebarFlipIconRegular as SidebarFlipIconRegularSharpDuotone, SidebarFlipIconSolid as SidebarFlipIconSolidSharpDuotone, SidebarFlipIconThin as SidebarFlipIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SidebarFlipIconLightClassic,
    "regular": SidebarFlipIconRegularClassic,
    "solid": SidebarFlipIconSolidClassic,
    "thin": SidebarFlipIconThinClassic,
  },
  "duotone": {
    "default": SidebarFlipIconDefaultDuotone,
    "light": SidebarFlipIconLightDuotone,
    "regular": SidebarFlipIconRegularDuotone,
    "thin": SidebarFlipIconThinDuotone,
  },
  "jelly": {
    "duo-regular": SidebarFlipIconDuoRegularJelly,
    "fill-regular": SidebarFlipIconFillRegularJelly,
    "regular": SidebarFlipIconRegularJelly,
  },
  "sharp": {
    "light": SidebarFlipIconLightSharp,
    "regular": SidebarFlipIconRegularSharp,
    "solid": SidebarFlipIconSolidSharp,
    "thin": SidebarFlipIconThinSharp,
  },
  "sharp-duotone": {
    "light": SidebarFlipIconLightSharpDuotone,
    "regular": SidebarFlipIconRegularSharpDuotone,
    "solid": SidebarFlipIconSolidSharpDuotone,
    "thin": SidebarFlipIconThinSharpDuotone,
  },
};

export const SidebarFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
