import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PowerOffIconLight as PowerOffIconLightClassic, PowerOffIconRegular as PowerOffIconRegularClassic, PowerOffIconSolid as PowerOffIconSolidClassic, PowerOffIconThin as PowerOffIconThinClassic } from "../static/classic/p.js";
import { PowerOffIconDefault as PowerOffIconDefaultDuotone, PowerOffIconLight as PowerOffIconLightDuotone, PowerOffIconRegular as PowerOffIconRegularDuotone, PowerOffIconThin as PowerOffIconThinDuotone } from "../static/duotone/p.js";
import { PowerOffIconLight as PowerOffIconLightSharp, PowerOffIconRegular as PowerOffIconRegularSharp, PowerOffIconSolid as PowerOffIconSolidSharp, PowerOffIconThin as PowerOffIconThinSharp } from "../static/sharp/p.js";
import { PowerOffIconLight as PowerOffIconLightSharpDuotone, PowerOffIconRegular as PowerOffIconRegularSharpDuotone, PowerOffIconSolid as PowerOffIconSolidSharpDuotone, PowerOffIconThin as PowerOffIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PowerOffIconLightClassic,
    "regular": PowerOffIconRegularClassic,
    "solid": PowerOffIconSolidClassic,
    "thin": PowerOffIconThinClassic,
  },
  "duotone": {
    "default": PowerOffIconDefaultDuotone,
    "light": PowerOffIconLightDuotone,
    "regular": PowerOffIconRegularDuotone,
    "thin": PowerOffIconThinDuotone,
  },
  "sharp": {
    "light": PowerOffIconLightSharp,
    "regular": PowerOffIconRegularSharp,
    "solid": PowerOffIconSolidSharp,
    "thin": PowerOffIconThinSharp,
  },
  "sharp-duotone": {
    "light": PowerOffIconLightSharpDuotone,
    "regular": PowerOffIconRegularSharpDuotone,
    "solid": PowerOffIconSolidSharpDuotone,
    "thin": PowerOffIconThinSharpDuotone,
  },
};

export const PowerOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
