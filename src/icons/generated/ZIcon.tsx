import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ZIconLight as ZIconLightClassic, ZIconRegular as ZIconRegularClassic, ZIconSolid as ZIconSolidClassic, ZIconThin as ZIconThinClassic } from "../static/classic/z.js";
import { ZIconLight as ZIconLightDuotone, ZIconRegular as ZIconRegularDuotone, ZIconThin as ZIconThinDuotone } from "../static/duotone/z.js";
import { ZIconLight as ZIconLightSharp, ZIconRegular as ZIconRegularSharp, ZIconSolid as ZIconSolidSharp, ZIconThin as ZIconThinSharp } from "../static/sharp/z.js";
import { ZIconLight as ZIconLightSharpDuotone, ZIconRegular as ZIconRegularSharpDuotone, ZIconThin as ZIconThinSharpDuotone } from "../static/sharp-duotone/z.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ZIconLightClassic,
    "regular": ZIconRegularClassic,
    "solid": ZIconSolidClassic,
    "thin": ZIconThinClassic,
  },
  "duotone": {
    "light": ZIconLightDuotone,
    "regular": ZIconRegularDuotone,
    "thin": ZIconThinDuotone,
  },
  "sharp": {
    "light": ZIconLightSharp,
    "regular": ZIconRegularSharp,
    "solid": ZIconSolidSharp,
    "thin": ZIconThinSharp,
  },
  "sharp-duotone": {
    "light": ZIconLightSharpDuotone,
    "regular": ZIconRegularSharpDuotone,
    "thin": ZIconThinSharpDuotone,
  },
};

export const ZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
