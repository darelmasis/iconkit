import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BacteriumIconLight as BacteriumIconLightClassic, BacteriumIconRegular as BacteriumIconRegularClassic, BacteriumIconSolid as BacteriumIconSolidClassic, BacteriumIconThin as BacteriumIconThinClassic } from "../static/classic/b.js";
import { BacteriumIconDefault as BacteriumIconDefaultDuotone, BacteriumIconLight as BacteriumIconLightDuotone, BacteriumIconRegular as BacteriumIconRegularDuotone, BacteriumIconThin as BacteriumIconThinDuotone } from "../static/duotone/b.js";
import { BacteriumIconLight as BacteriumIconLightSharp, BacteriumIconRegular as BacteriumIconRegularSharp, BacteriumIconSolid as BacteriumIconSolidSharp, BacteriumIconThin as BacteriumIconThinSharp } from "../static/sharp/b.js";
import { BacteriumIconLight as BacteriumIconLightSharpDuotone, BacteriumIconRegular as BacteriumIconRegularSharpDuotone, BacteriumIconSolid as BacteriumIconSolidSharpDuotone, BacteriumIconThin as BacteriumIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BacteriumIconLightClassic,
    "regular": BacteriumIconRegularClassic,
    "solid": BacteriumIconSolidClassic,
    "thin": BacteriumIconThinClassic,
  },
  "duotone": {
    "default": BacteriumIconDefaultDuotone,
    "light": BacteriumIconLightDuotone,
    "regular": BacteriumIconRegularDuotone,
    "thin": BacteriumIconThinDuotone,
  },
  "sharp": {
    "light": BacteriumIconLightSharp,
    "regular": BacteriumIconRegularSharp,
    "solid": BacteriumIconSolidSharp,
    "thin": BacteriumIconThinSharp,
  },
  "sharp-duotone": {
    "light": BacteriumIconLightSharpDuotone,
    "regular": BacteriumIconRegularSharpDuotone,
    "solid": BacteriumIconSolidSharpDuotone,
    "thin": BacteriumIconThinSharpDuotone,
  },
};

export const BacteriumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
