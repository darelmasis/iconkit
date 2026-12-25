import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BucketIconLight as BucketIconLightClassic, BucketIconRegular as BucketIconRegularClassic, BucketIconSolid as BucketIconSolidClassic, BucketIconThin as BucketIconThinClassic } from "../static/classic/b.js";
import { BucketIconDefault as BucketIconDefaultDuotone, BucketIconLight as BucketIconLightDuotone, BucketIconRegular as BucketIconRegularDuotone, BucketIconThin as BucketIconThinDuotone } from "../static/duotone/b.js";
import { BucketIconLight as BucketIconLightSharp, BucketIconRegular as BucketIconRegularSharp, BucketIconSolid as BucketIconSolidSharp, BucketIconThin as BucketIconThinSharp } from "../static/sharp/b.js";
import { BucketIconLight as BucketIconLightSharpDuotone, BucketIconRegular as BucketIconRegularSharpDuotone, BucketIconSolid as BucketIconSolidSharpDuotone, BucketIconThin as BucketIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BucketIconLightClassic,
    "regular": BucketIconRegularClassic,
    "solid": BucketIconSolidClassic,
    "thin": BucketIconThinClassic,
  },
  "duotone": {
    "default": BucketIconDefaultDuotone,
    "light": BucketIconLightDuotone,
    "regular": BucketIconRegularDuotone,
    "thin": BucketIconThinDuotone,
  },
  "sharp": {
    "light": BucketIconLightSharp,
    "regular": BucketIconRegularSharp,
    "solid": BucketIconSolidSharp,
    "thin": BucketIconThinSharp,
  },
  "sharp-duotone": {
    "light": BucketIconLightSharpDuotone,
    "regular": BucketIconRegularSharpDuotone,
    "solid": BucketIconSolidSharpDuotone,
    "thin": BucketIconThinSharpDuotone,
  },
};

export const BucketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
