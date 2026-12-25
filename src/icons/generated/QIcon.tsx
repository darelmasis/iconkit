import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QIconLight as QIconLightClassic, QIconRegular as QIconRegularClassic, QIconSolid as QIconSolidClassic, QIconThin as QIconThinClassic } from "../static/classic/q.js";
import { QIconLight as QIconLightDuotone, QIconRegular as QIconRegularDuotone, QIconThin as QIconThinDuotone } from "../static/duotone/q.js";
import { QIconLight as QIconLightSharp, QIconRegular as QIconRegularSharp, QIconSolid as QIconSolidSharp, QIconThin as QIconThinSharp } from "../static/sharp/q.js";
import { QIconLight as QIconLightSharpDuotone, QIconRegular as QIconRegularSharpDuotone, QIconThin as QIconThinSharpDuotone } from "../static/sharp-duotone/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QIconLightClassic,
    "regular": QIconRegularClassic,
    "solid": QIconSolidClassic,
    "thin": QIconThinClassic,
  },
  "duotone": {
    "light": QIconLightDuotone,
    "regular": QIconRegularDuotone,
    "thin": QIconThinDuotone,
  },
  "sharp": {
    "light": QIconLightSharp,
    "regular": QIconRegularSharp,
    "solid": QIconSolidSharp,
    "thin": QIconThinSharp,
  },
  "sharp-duotone": {
    "light": QIconLightSharpDuotone,
    "regular": QIconRegularSharpDuotone,
    "thin": QIconThinSharpDuotone,
  },
};

export const QIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
