import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KerningIconLight as KerningIconLightClassic, KerningIconRegular as KerningIconRegularClassic, KerningIconSolid as KerningIconSolidClassic, KerningIconThin as KerningIconThinClassic } from "../static/classic/k.js";
import { KerningIconDefault as KerningIconDefaultDuotone, KerningIconLight as KerningIconLightDuotone, KerningIconRegular as KerningIconRegularDuotone, KerningIconThin as KerningIconThinDuotone } from "../static/duotone/k.js";
import { KerningIconLight as KerningIconLightSharp, KerningIconRegular as KerningIconRegularSharp, KerningIconSolid as KerningIconSolidSharp, KerningIconThin as KerningIconThinSharp } from "../static/sharp/k.js";
import { KerningIconLight as KerningIconLightSharpDuotone, KerningIconRegular as KerningIconRegularSharpDuotone, KerningIconSolid as KerningIconSolidSharpDuotone, KerningIconThin as KerningIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KerningIconLightClassic,
    "regular": KerningIconRegularClassic,
    "solid": KerningIconSolidClassic,
    "thin": KerningIconThinClassic,
  },
  "duotone": {
    "default": KerningIconDefaultDuotone,
    "light": KerningIconLightDuotone,
    "regular": KerningIconRegularDuotone,
    "thin": KerningIconThinDuotone,
  },
  "sharp": {
    "light": KerningIconLightSharp,
    "regular": KerningIconRegularSharp,
    "solid": KerningIconSolidSharp,
    "thin": KerningIconThinSharp,
  },
  "sharp-duotone": {
    "light": KerningIconLightSharpDuotone,
    "regular": KerningIconRegularSharpDuotone,
    "solid": KerningIconSolidSharpDuotone,
    "thin": KerningIconThinSharpDuotone,
  },
};

export const KerningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
