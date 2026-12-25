import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToolboxIconLight as ToolboxIconLightClassic, ToolboxIconRegular as ToolboxIconRegularClassic, ToolboxIconSolid as ToolboxIconSolidClassic, ToolboxIconThin as ToolboxIconThinClassic } from "../static/classic/t.js";
import { ToolboxIconDefault as ToolboxIconDefaultDuotone, ToolboxIconLight as ToolboxIconLightDuotone, ToolboxIconRegular as ToolboxIconRegularDuotone, ToolboxIconThin as ToolboxIconThinDuotone } from "../static/duotone/t.js";
import { ToolboxIconLight as ToolboxIconLightSharp, ToolboxIconRegular as ToolboxIconRegularSharp, ToolboxIconSolid as ToolboxIconSolidSharp, ToolboxIconThin as ToolboxIconThinSharp } from "../static/sharp/t.js";
import { ToolboxIconLight as ToolboxIconLightSharpDuotone, ToolboxIconRegular as ToolboxIconRegularSharpDuotone, ToolboxIconSolid as ToolboxIconSolidSharpDuotone, ToolboxIconThin as ToolboxIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToolboxIconLightClassic,
    "regular": ToolboxIconRegularClassic,
    "solid": ToolboxIconSolidClassic,
    "thin": ToolboxIconThinClassic,
  },
  "duotone": {
    "default": ToolboxIconDefaultDuotone,
    "light": ToolboxIconLightDuotone,
    "regular": ToolboxIconRegularDuotone,
    "thin": ToolboxIconThinDuotone,
  },
  "sharp": {
    "light": ToolboxIconLightSharp,
    "regular": ToolboxIconRegularSharp,
    "solid": ToolboxIconSolidSharp,
    "thin": ToolboxIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToolboxIconLightSharpDuotone,
    "regular": ToolboxIconRegularSharpDuotone,
    "solid": ToolboxIconSolidSharpDuotone,
    "thin": ToolboxIconThinSharpDuotone,
  },
};

export const ToolboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
