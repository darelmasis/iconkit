import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlindsRaisedIconLight as BlindsRaisedIconLightClassic, BlindsRaisedIconRegular as BlindsRaisedIconRegularClassic, BlindsRaisedIconSolid as BlindsRaisedIconSolidClassic, BlindsRaisedIconThin as BlindsRaisedIconThinClassic } from "../static/classic/b.js";
import { BlindsRaisedIconDefault as BlindsRaisedIconDefaultDuotone, BlindsRaisedIconLight as BlindsRaisedIconLightDuotone, BlindsRaisedIconRegular as BlindsRaisedIconRegularDuotone, BlindsRaisedIconThin as BlindsRaisedIconThinDuotone } from "../static/duotone/b.js";
import { BlindsRaisedIconLight as BlindsRaisedIconLightSharp, BlindsRaisedIconRegular as BlindsRaisedIconRegularSharp, BlindsRaisedIconSolid as BlindsRaisedIconSolidSharp, BlindsRaisedIconThin as BlindsRaisedIconThinSharp } from "../static/sharp/b.js";
import { BlindsRaisedIconLight as BlindsRaisedIconLightSharpDuotone, BlindsRaisedIconRegular as BlindsRaisedIconRegularSharpDuotone, BlindsRaisedIconSolid as BlindsRaisedIconSolidSharpDuotone, BlindsRaisedIconThin as BlindsRaisedIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlindsRaisedIconLightClassic,
    "regular": BlindsRaisedIconRegularClassic,
    "solid": BlindsRaisedIconSolidClassic,
    "thin": BlindsRaisedIconThinClassic,
  },
  "duotone": {
    "default": BlindsRaisedIconDefaultDuotone,
    "light": BlindsRaisedIconLightDuotone,
    "regular": BlindsRaisedIconRegularDuotone,
    "thin": BlindsRaisedIconThinDuotone,
  },
  "sharp": {
    "light": BlindsRaisedIconLightSharp,
    "regular": BlindsRaisedIconRegularSharp,
    "solid": BlindsRaisedIconSolidSharp,
    "thin": BlindsRaisedIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlindsRaisedIconLightSharpDuotone,
    "regular": BlindsRaisedIconRegularSharpDuotone,
    "solid": BlindsRaisedIconSolidSharpDuotone,
    "thin": BlindsRaisedIconThinSharpDuotone,
  },
};

export const BlindsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
