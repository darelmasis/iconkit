import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnUpLeftIconLight as ArrowUTurnUpLeftIconLightClassic, ArrowUTurnUpLeftIconRegular as ArrowUTurnUpLeftIconRegularClassic, ArrowUTurnUpLeftIconSolid as ArrowUTurnUpLeftIconSolidClassic, ArrowUTurnUpLeftIconThin as ArrowUTurnUpLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnUpLeftIconDefault as ArrowUTurnUpLeftIconDefaultDuotone, ArrowUTurnUpLeftIconLight as ArrowUTurnUpLeftIconLightDuotone, ArrowUTurnUpLeftIconRegular as ArrowUTurnUpLeftIconRegularDuotone, ArrowUTurnUpLeftIconThin as ArrowUTurnUpLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnUpLeftIconLight as ArrowUTurnUpLeftIconLightSharp, ArrowUTurnUpLeftIconRegular as ArrowUTurnUpLeftIconRegularSharp, ArrowUTurnUpLeftIconSolid as ArrowUTurnUpLeftIconSolidSharp, ArrowUTurnUpLeftIconThin as ArrowUTurnUpLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnUpLeftIconLight as ArrowUTurnUpLeftIconLightSharpDuotone, ArrowUTurnUpLeftIconRegular as ArrowUTurnUpLeftIconRegularSharpDuotone, ArrowUTurnUpLeftIconSolid as ArrowUTurnUpLeftIconSolidSharpDuotone, ArrowUTurnUpLeftIconThin as ArrowUTurnUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnUpLeftIconLightClassic,
    "regular": ArrowUTurnUpLeftIconRegularClassic,
    "solid": ArrowUTurnUpLeftIconSolidClassic,
    "thin": ArrowUTurnUpLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnUpLeftIconDefaultDuotone,
    "light": ArrowUTurnUpLeftIconLightDuotone,
    "regular": ArrowUTurnUpLeftIconRegularDuotone,
    "thin": ArrowUTurnUpLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnUpLeftIconLightSharp,
    "regular": ArrowUTurnUpLeftIconRegularSharp,
    "solid": ArrowUTurnUpLeftIconSolidSharp,
    "thin": ArrowUTurnUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnUpLeftIconLightSharpDuotone,
    "regular": ArrowUTurnUpLeftIconRegularSharpDuotone,
    "solid": ArrowUTurnUpLeftIconSolidSharpDuotone,
    "thin": ArrowUTurnUpLeftIconThinSharpDuotone,
  },
};

export const ArrowUTurnUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
