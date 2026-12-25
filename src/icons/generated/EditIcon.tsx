import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EditIconLight as EditIconLightClassic, EditIconRegular as EditIconRegularClassic, EditIconSolid as EditIconSolidClassic, EditIconThin as EditIconThinClassic } from "../static/classic/e.js";
import { EditIconDefault as EditIconDefaultDuotone, EditIconLight as EditIconLightDuotone, EditIconRegular as EditIconRegularDuotone, EditIconThin as EditIconThinDuotone } from "../static/duotone/e.js";
import { EditIconLight as EditIconLightSharp, EditIconRegular as EditIconRegularSharp, EditIconSolid as EditIconSolidSharp, EditIconThin as EditIconThinSharp } from "../static/sharp/e.js";
import { EditIconLight as EditIconLightSharpDuotone, EditIconRegular as EditIconRegularSharpDuotone, EditIconSolid as EditIconSolidSharpDuotone, EditIconThin as EditIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EditIconDuoSemibold as EditIconDuoSemiboldUtility, EditIconFillSemibold as EditIconFillSemiboldUtility, EditIconSemibold as EditIconSemiboldUtility } from "../static/utility/e.js";
import { EditIconSemibold as EditIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EditIconLightClassic,
    "regular": EditIconRegularClassic,
    "solid": EditIconSolidClassic,
    "thin": EditIconThinClassic,
  },
  "duotone": {
    "default": EditIconDefaultDuotone,
    "light": EditIconLightDuotone,
    "regular": EditIconRegularDuotone,
    "thin": EditIconThinDuotone,
  },
  "sharp": {
    "light": EditIconLightSharp,
    "regular": EditIconRegularSharp,
    "solid": EditIconSolidSharp,
    "thin": EditIconThinSharp,
  },
  "sharp-duotone": {
    "light": EditIconLightSharpDuotone,
    "regular": EditIconRegularSharpDuotone,
    "solid": EditIconSolidSharpDuotone,
    "thin": EditIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": EditIconDuoSemiboldUtility,
    "fill-semibold": EditIconFillSemiboldUtility,
    "semibold": EditIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": EditIconSemiboldWhiteboard,
  },
};

export const EditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
