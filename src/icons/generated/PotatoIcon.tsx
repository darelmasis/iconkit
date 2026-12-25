import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PotatoIconLight as PotatoIconLightClassic, PotatoIconRegular as PotatoIconRegularClassic, PotatoIconSolid as PotatoIconSolidClassic, PotatoIconThin as PotatoIconThinClassic } from "../static/classic/p.js";
import { PotatoIconDefault as PotatoIconDefaultDuotone, PotatoIconLight as PotatoIconLightDuotone, PotatoIconRegular as PotatoIconRegularDuotone, PotatoIconThin as PotatoIconThinDuotone } from "../static/duotone/p.js";
import { PotatoIconLight as PotatoIconLightSharp, PotatoIconRegular as PotatoIconRegularSharp, PotatoIconSolid as PotatoIconSolidSharp, PotatoIconThin as PotatoIconThinSharp } from "../static/sharp/p.js";
import { PotatoIconLight as PotatoIconLightSharpDuotone, PotatoIconRegular as PotatoIconRegularSharpDuotone, PotatoIconSolid as PotatoIconSolidSharpDuotone, PotatoIconThin as PotatoIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PotatoIconLightClassic,
    "regular": PotatoIconRegularClassic,
    "solid": PotatoIconSolidClassic,
    "thin": PotatoIconThinClassic,
  },
  "duotone": {
    "default": PotatoIconDefaultDuotone,
    "light": PotatoIconLightDuotone,
    "regular": PotatoIconRegularDuotone,
    "thin": PotatoIconThinDuotone,
  },
  "sharp": {
    "light": PotatoIconLightSharp,
    "regular": PotatoIconRegularSharp,
    "solid": PotatoIconSolidSharp,
    "thin": PotatoIconThinSharp,
  },
  "sharp-duotone": {
    "light": PotatoIconLightSharpDuotone,
    "regular": PotatoIconRegularSharpDuotone,
    "solid": PotatoIconSolidSharpDuotone,
    "thin": PotatoIconThinSharpDuotone,
  },
};

export const PotatoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
