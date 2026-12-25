import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlSoftServeIconLight as BowlSoftServeIconLightClassic, BowlSoftServeIconRegular as BowlSoftServeIconRegularClassic, BowlSoftServeIconSolid as BowlSoftServeIconSolidClassic, BowlSoftServeIconThin as BowlSoftServeIconThinClassic } from "../static/classic/b.js";
import { BowlSoftServeIconDefault as BowlSoftServeIconDefaultDuotone, BowlSoftServeIconLight as BowlSoftServeIconLightDuotone, BowlSoftServeIconRegular as BowlSoftServeIconRegularDuotone, BowlSoftServeIconThin as BowlSoftServeIconThinDuotone } from "../static/duotone/b.js";
import { BowlSoftServeIconLight as BowlSoftServeIconLightSharp, BowlSoftServeIconRegular as BowlSoftServeIconRegularSharp, BowlSoftServeIconSolid as BowlSoftServeIconSolidSharp, BowlSoftServeIconThin as BowlSoftServeIconThinSharp } from "../static/sharp/b.js";
import { BowlSoftServeIconLight as BowlSoftServeIconLightSharpDuotone, BowlSoftServeIconRegular as BowlSoftServeIconRegularSharpDuotone, BowlSoftServeIconSolid as BowlSoftServeIconSolidSharpDuotone, BowlSoftServeIconThin as BowlSoftServeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlSoftServeIconLightClassic,
    "regular": BowlSoftServeIconRegularClassic,
    "solid": BowlSoftServeIconSolidClassic,
    "thin": BowlSoftServeIconThinClassic,
  },
  "duotone": {
    "default": BowlSoftServeIconDefaultDuotone,
    "light": BowlSoftServeIconLightDuotone,
    "regular": BowlSoftServeIconRegularDuotone,
    "thin": BowlSoftServeIconThinDuotone,
  },
  "sharp": {
    "light": BowlSoftServeIconLightSharp,
    "regular": BowlSoftServeIconRegularSharp,
    "solid": BowlSoftServeIconSolidSharp,
    "thin": BowlSoftServeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlSoftServeIconLightSharpDuotone,
    "regular": BowlSoftServeIconRegularSharpDuotone,
    "solid": BowlSoftServeIconSolidSharpDuotone,
    "thin": BowlSoftServeIconThinSharpDuotone,
  },
};

export const BowlSoftServeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
