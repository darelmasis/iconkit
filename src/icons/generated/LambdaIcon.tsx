import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LambdaIconLight as LambdaIconLightClassic, LambdaIconRegular as LambdaIconRegularClassic, LambdaIconSolid as LambdaIconSolidClassic, LambdaIconThin as LambdaIconThinClassic } from "../static/classic/l.js";
import { LambdaIconLight as LambdaIconLightDuotone, LambdaIconRegular as LambdaIconRegularDuotone, LambdaIconThin as LambdaIconThinDuotone } from "../static/duotone/l.js";
import { LambdaIconLight as LambdaIconLightSharp, LambdaIconRegular as LambdaIconRegularSharp, LambdaIconSolid as LambdaIconSolidSharp, LambdaIconThin as LambdaIconThinSharp } from "../static/sharp/l.js";
import { LambdaIconLight as LambdaIconLightSharpDuotone, LambdaIconRegular as LambdaIconRegularSharpDuotone, LambdaIconThin as LambdaIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LambdaIconLightClassic,
    "regular": LambdaIconRegularClassic,
    "solid": LambdaIconSolidClassic,
    "thin": LambdaIconThinClassic,
  },
  "duotone": {
    "light": LambdaIconLightDuotone,
    "regular": LambdaIconRegularDuotone,
    "thin": LambdaIconThinDuotone,
  },
  "sharp": {
    "light": LambdaIconLightSharp,
    "regular": LambdaIconRegularSharp,
    "solid": LambdaIconSolidSharp,
    "thin": LambdaIconThinSharp,
  },
  "sharp-duotone": {
    "light": LambdaIconLightSharpDuotone,
    "regular": LambdaIconRegularSharpDuotone,
    "thin": LambdaIconThinSharpDuotone,
  },
};

export const LambdaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
