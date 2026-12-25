import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgeSheriffIconLight as BadgeSheriffIconLightClassic, BadgeSheriffIconRegular as BadgeSheriffIconRegularClassic, BadgeSheriffIconSolid as BadgeSheriffIconSolidClassic, BadgeSheriffIconThin as BadgeSheriffIconThinClassic } from "../static/classic/b.js";
import { BadgeSheriffIconDefault as BadgeSheriffIconDefaultDuotone, BadgeSheriffIconLight as BadgeSheriffIconLightDuotone, BadgeSheriffIconRegular as BadgeSheriffIconRegularDuotone, BadgeSheriffIconThin as BadgeSheriffIconThinDuotone } from "../static/duotone/b.js";
import { BadgeSheriffIconLight as BadgeSheriffIconLightSharp, BadgeSheriffIconRegular as BadgeSheriffIconRegularSharp, BadgeSheriffIconSolid as BadgeSheriffIconSolidSharp, BadgeSheriffIconThin as BadgeSheriffIconThinSharp } from "../static/sharp/b.js";
import { BadgeSheriffIconLight as BadgeSheriffIconLightSharpDuotone, BadgeSheriffIconRegular as BadgeSheriffIconRegularSharpDuotone, BadgeSheriffIconSolid as BadgeSheriffIconSolidSharpDuotone, BadgeSheriffIconThin as BadgeSheriffIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgeSheriffIconLightClassic,
    "regular": BadgeSheriffIconRegularClassic,
    "solid": BadgeSheriffIconSolidClassic,
    "thin": BadgeSheriffIconThinClassic,
  },
  "duotone": {
    "default": BadgeSheriffIconDefaultDuotone,
    "light": BadgeSheriffIconLightDuotone,
    "regular": BadgeSheriffIconRegularDuotone,
    "thin": BadgeSheriffIconThinDuotone,
  },
  "sharp": {
    "light": BadgeSheriffIconLightSharp,
    "regular": BadgeSheriffIconRegularSharp,
    "solid": BadgeSheriffIconSolidSharp,
    "thin": BadgeSheriffIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgeSheriffIconLightSharpDuotone,
    "regular": BadgeSheriffIconRegularSharpDuotone,
    "solid": BadgeSheriffIconSolidSharpDuotone,
    "thin": BadgeSheriffIconThinSharpDuotone,
  },
};

export const BadgeSheriffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
