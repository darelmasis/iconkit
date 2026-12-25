import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClosedCaptioningSlashIconLight as ClosedCaptioningSlashIconLightClassic, ClosedCaptioningSlashIconRegular as ClosedCaptioningSlashIconRegularClassic, ClosedCaptioningSlashIconSolid as ClosedCaptioningSlashIconSolidClassic, ClosedCaptioningSlashIconThin as ClosedCaptioningSlashIconThinClassic } from "../static/classic/c.js";
import { ClosedCaptioningSlashIconDefault as ClosedCaptioningSlashIconDefaultDuotone, ClosedCaptioningSlashIconLight as ClosedCaptioningSlashIconLightDuotone, ClosedCaptioningSlashIconRegular as ClosedCaptioningSlashIconRegularDuotone, ClosedCaptioningSlashIconThin as ClosedCaptioningSlashIconThinDuotone } from "../static/duotone/c.js";
import { ClosedCaptioningSlashIconLight as ClosedCaptioningSlashIconLightSharp, ClosedCaptioningSlashIconRegular as ClosedCaptioningSlashIconRegularSharp, ClosedCaptioningSlashIconSolid as ClosedCaptioningSlashIconSolidSharp, ClosedCaptioningSlashIconThin as ClosedCaptioningSlashIconThinSharp } from "../static/sharp/c.js";
import { ClosedCaptioningSlashIconLight as ClosedCaptioningSlashIconLightSharpDuotone, ClosedCaptioningSlashIconRegular as ClosedCaptioningSlashIconRegularSharpDuotone, ClosedCaptioningSlashIconSolid as ClosedCaptioningSlashIconSolidSharpDuotone, ClosedCaptioningSlashIconThin as ClosedCaptioningSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClosedCaptioningSlashIconLightClassic,
    "regular": ClosedCaptioningSlashIconRegularClassic,
    "solid": ClosedCaptioningSlashIconSolidClassic,
    "thin": ClosedCaptioningSlashIconThinClassic,
  },
  "duotone": {
    "default": ClosedCaptioningSlashIconDefaultDuotone,
    "light": ClosedCaptioningSlashIconLightDuotone,
    "regular": ClosedCaptioningSlashIconRegularDuotone,
    "thin": ClosedCaptioningSlashIconThinDuotone,
  },
  "sharp": {
    "light": ClosedCaptioningSlashIconLightSharp,
    "regular": ClosedCaptioningSlashIconRegularSharp,
    "solid": ClosedCaptioningSlashIconSolidSharp,
    "thin": ClosedCaptioningSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClosedCaptioningSlashIconLightSharpDuotone,
    "regular": ClosedCaptioningSlashIconRegularSharpDuotone,
    "solid": ClosedCaptioningSlashIconSolidSharpDuotone,
    "thin": ClosedCaptioningSlashIconThinSharpDuotone,
  },
};

export const ClosedCaptioningSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
