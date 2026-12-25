import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxBallotIconLight as BoxBallotIconLightClassic, BoxBallotIconRegular as BoxBallotIconRegularClassic, BoxBallotIconSolid as BoxBallotIconSolidClassic, BoxBallotIconThin as BoxBallotIconThinClassic } from "../static/classic/b.js";
import { BoxBallotIconDefault as BoxBallotIconDefaultDuotone, BoxBallotIconLight as BoxBallotIconLightDuotone, BoxBallotIconRegular as BoxBallotIconRegularDuotone, BoxBallotIconThin as BoxBallotIconThinDuotone } from "../static/duotone/b.js";
import { BoxBallotIconLight as BoxBallotIconLightSharp, BoxBallotIconRegular as BoxBallotIconRegularSharp, BoxBallotIconSolid as BoxBallotIconSolidSharp, BoxBallotIconThin as BoxBallotIconThinSharp } from "../static/sharp/b.js";
import { BoxBallotIconLight as BoxBallotIconLightSharpDuotone, BoxBallotIconRegular as BoxBallotIconRegularSharpDuotone, BoxBallotIconSolid as BoxBallotIconSolidSharpDuotone, BoxBallotIconThin as BoxBallotIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxBallotIconLightClassic,
    "regular": BoxBallotIconRegularClassic,
    "solid": BoxBallotIconSolidClassic,
    "thin": BoxBallotIconThinClassic,
  },
  "duotone": {
    "default": BoxBallotIconDefaultDuotone,
    "light": BoxBallotIconLightDuotone,
    "regular": BoxBallotIconRegularDuotone,
    "thin": BoxBallotIconThinDuotone,
  },
  "sharp": {
    "light": BoxBallotIconLightSharp,
    "regular": BoxBallotIconRegularSharp,
    "solid": BoxBallotIconSolidSharp,
    "thin": BoxBallotIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxBallotIconLightSharpDuotone,
    "regular": BoxBallotIconRegularSharpDuotone,
    "solid": BoxBallotIconSolidSharpDuotone,
    "thin": BoxBallotIconThinSharpDuotone,
  },
};

export const BoxBallotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
