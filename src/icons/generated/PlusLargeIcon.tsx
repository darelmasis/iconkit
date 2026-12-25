import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlusLargeIconLight as PlusLargeIconLightClassic, PlusLargeIconRegular as PlusLargeIconRegularClassic, PlusLargeIconSolid as PlusLargeIconSolidClassic, PlusLargeIconThin as PlusLargeIconThinClassic } from "../static/classic/p.js";
import { PlusLargeIconLight as PlusLargeIconLightDuotone, PlusLargeIconRegular as PlusLargeIconRegularDuotone, PlusLargeIconThin as PlusLargeIconThinDuotone } from "../static/duotone/p.js";
import { PlusLargeIconRegular as PlusLargeIconRegularPixel } from "../static/pixel/p.js";
import { PlusLargeIconLight as PlusLargeIconLightSharp, PlusLargeIconRegular as PlusLargeIconRegularSharp, PlusLargeIconSolid as PlusLargeIconSolidSharp, PlusLargeIconThin as PlusLargeIconThinSharp } from "../static/sharp/p.js";
import { PlusLargeIconLight as PlusLargeIconLightSharpDuotone, PlusLargeIconRegular as PlusLargeIconRegularSharpDuotone, PlusLargeIconThin as PlusLargeIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlusLargeIconLightClassic,
    "regular": PlusLargeIconRegularClassic,
    "solid": PlusLargeIconSolidClassic,
    "thin": PlusLargeIconThinClassic,
  },
  "duotone": {
    "light": PlusLargeIconLightDuotone,
    "regular": PlusLargeIconRegularDuotone,
    "thin": PlusLargeIconThinDuotone,
  },
  "pixel": {
    "regular": PlusLargeIconRegularPixel,
  },
  "sharp": {
    "light": PlusLargeIconLightSharp,
    "regular": PlusLargeIconRegularSharp,
    "solid": PlusLargeIconSolidSharp,
    "thin": PlusLargeIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlusLargeIconLightSharpDuotone,
    "regular": PlusLargeIconRegularSharpDuotone,
    "thin": PlusLargeIconThinSharpDuotone,
  },
};

export const PlusLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
