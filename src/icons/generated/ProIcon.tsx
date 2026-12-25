import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ProIconLight as ProIconLightClassic, ProIconRegular as ProIconRegularClassic, ProIconSolid as ProIconSolidClassic, ProIconThin as ProIconThinClassic } from "../static/classic/p.js";
import { ProIconDefault as ProIconDefaultDuotone, ProIconLight as ProIconLightDuotone, ProIconRegular as ProIconRegularDuotone, ProIconThin as ProIconThinDuotone } from "../static/duotone/p.js";
import { ProIconLight as ProIconLightSharp, ProIconRegular as ProIconRegularSharp, ProIconSolid as ProIconSolidSharp, ProIconThin as ProIconThinSharp } from "../static/sharp/p.js";
import { ProIconLight as ProIconLightSharpDuotone, ProIconRegular as ProIconRegularSharpDuotone, ProIconSolid as ProIconSolidSharpDuotone, ProIconThin as ProIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ProIconLightClassic,
    "regular": ProIconRegularClassic,
    "solid": ProIconSolidClassic,
    "thin": ProIconThinClassic,
  },
  "duotone": {
    "default": ProIconDefaultDuotone,
    "light": ProIconLightDuotone,
    "regular": ProIconRegularDuotone,
    "thin": ProIconThinDuotone,
  },
  "sharp": {
    "light": ProIconLightSharp,
    "regular": ProIconRegularSharp,
    "solid": ProIconSolidSharp,
    "thin": ProIconThinSharp,
  },
  "sharp-duotone": {
    "light": ProIconLightSharpDuotone,
    "regular": ProIconRegularSharpDuotone,
    "solid": ProIconSolidSharpDuotone,
    "thin": ProIconThinSharpDuotone,
  },
};

export const ProIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
