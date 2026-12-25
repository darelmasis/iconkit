import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellOnIconLight as BellOnIconLightClassic, BellOnIconRegular as BellOnIconRegularClassic, BellOnIconSolid as BellOnIconSolidClassic, BellOnIconThin as BellOnIconThinClassic } from "../static/classic/b.js";
import { BellOnIconDefault as BellOnIconDefaultDuotone, BellOnIconLight as BellOnIconLightDuotone, BellOnIconRegular as BellOnIconRegularDuotone, BellOnIconThin as BellOnIconThinDuotone } from "../static/duotone/b.js";
import { BellOnIconLight as BellOnIconLightSharp, BellOnIconRegular as BellOnIconRegularSharp, BellOnIconSolid as BellOnIconSolidSharp, BellOnIconThin as BellOnIconThinSharp } from "../static/sharp/b.js";
import { BellOnIconLight as BellOnIconLightSharpDuotone, BellOnIconRegular as BellOnIconRegularSharpDuotone, BellOnIconSolid as BellOnIconSolidSharpDuotone, BellOnIconThin as BellOnIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellOnIconLightClassic,
    "regular": BellOnIconRegularClassic,
    "solid": BellOnIconSolidClassic,
    "thin": BellOnIconThinClassic,
  },
  "duotone": {
    "default": BellOnIconDefaultDuotone,
    "light": BellOnIconLightDuotone,
    "regular": BellOnIconRegularDuotone,
    "thin": BellOnIconThinDuotone,
  },
  "sharp": {
    "light": BellOnIconLightSharp,
    "regular": BellOnIconRegularSharp,
    "solid": BellOnIconSolidSharp,
    "thin": BellOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellOnIconLightSharpDuotone,
    "regular": BellOnIconRegularSharpDuotone,
    "solid": BellOnIconSolidSharpDuotone,
    "thin": BellOnIconThinSharpDuotone,
  },
};

export const BellOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
